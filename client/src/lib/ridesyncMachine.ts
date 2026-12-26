/**
 * Pure TypeScript reducer modelling the RideSync booking lifecycle and experiments.
 * Mirrors the exact guards verified in RideSync/server/src/services/:
 * - ride.service.js (VALID_TRANSITIONS, atomic Ride+Driver findOneAndUpdate)
 * - matching.service.js (Redis GEO lookup with MongoDB $near fallback)
 * - redis.service.js & kafkaProducer.js (non-throwing graceful degradation)
 * - payment.service.js (Idempotency-Key replay & atomic pending -> success)
 */

export type RideStatus = 'idle' | 'requested' | 'accepted' | 'started' | 'completed' | 'cancelled';
export type PaymentStatus = 'none' | 'pending' | 'success' | 'failed';
export type StageIndex = 0 | 1 | 2 | 3 | 4 | 5;

export interface SimLogEntry {
  id: string;
  source: 'REST' | 'MongoDB' | 'Redis' | 'Kafka' | 'Socket.IO' | 'Payment' | 'Guard';
  kind: 'info' | 'ok' | 'warn' | 'rejected';
  message: string;
}

export interface RideSyncState {
  rideId: string;
  stage: StageIndex;
  status: RideStatus;
  paymentStatus: PaymentStatus;
  assignedDriver: string | null;
  matchedCandidate: string | null;
  idempotencyKey: string | null;
  paymentSettlementCount: number;
  providerReference: string | null;
  redisOnline: boolean;
  kafkaOnline: boolean;
  lastExperimentOutcome: string | null;
  log: SimLogEntry[];
  seq: number;
}

export type RideSyncAction =
  | { type: 'RESET' }
  | { type: 'SET_STAGE'; stage: StageIndex }
  | { type: 'STEP_NEXT' }
  | { type: 'RACE_ACCEPT'; driverA?: string; driverB?: string }
  | { type: 'SEND_PAYMENT_TWICE'; key?: string }
  | { type: 'SKIP_STATE_ATTEMPT' }
  | { type: 'TOGGLE_REDIS' }
  | { type: 'TOGGLE_KAFKA' };

export const VALID_TRANSITIONS: Record<Exclude<RideStatus, 'idle'>, RideStatus[]> = {
  requested: ['accepted', 'cancelled'],
  accepted: ['started', 'cancelled'],
  started: ['completed'],
  completed: [],
  cancelled: [],
};

export const STAGE_LABELS = [
  { stage: 0 as StageIndex, key: 'request', title: 'Request', status: 'requested' as RideStatus },
  { stage: 1 as StageIndex, key: 'match', title: 'Match', status: 'requested' as RideStatus },
  { stage: 2 as StageIndex, key: 'accept', title: 'Accept', status: 'accepted' as RideStatus },
  { stage: 3 as StageIndex, key: 'start', title: 'Start', status: 'started' as RideStatus },
  { stage: 4 as StageIndex, key: 'complete', title: 'Complete', status: 'completed' as RideStatus },
  { stage: 5 as StageIndex, key: 'pay', title: 'Pay', status: 'completed' as RideStatus },
] as const;

function appendLog(
  state: RideSyncState,
  source: SimLogEntry['source'],
  kind: SimLogEntry['kind'],
  message: string,
): { log: SimLogEntry[]; seq: number } {
  const nextSeq = state.seq + 1;
  const entry: SimLogEntry = {
    id: `evt_demo_${String(nextSeq).padStart(2, '0')}`,
    source,
    kind,
    message,
  };
  return {
    log: [entry, ...state.log].slice(0, 12),
    seq: nextSeq,
  };
}

export function createInitialRideSyncState(overrides?: Partial<Pick<RideSyncState, 'redisOnline' | 'kafkaOnline'>>): RideSyncState {
  return {
    rideId: 'ride_demo_01',
    stage: 0,
    status: 'requested',
    paymentStatus: 'none',
    assignedDriver: null,
    matchedCandidate: null,
    idempotencyKey: null,
    paymentSettlementCount: 0,
    providerReference: null,
    redisOnline: overrides?.redisOnline ?? true,
    kafkaOnline: overrides?.kafkaOnline ?? true,
    lastExperimentOutcome: null,
    seq: 1,
    log: [
      {
        id: 'evt_demo_01',
        source: 'MongoDB',
        kind: 'ok',
        message: 'POST /api/rides → Ride.create({ id: "ride_demo_01", status: "requested" })',
      },
    ],
  };
}

function advanceToStage(state: RideSyncState, target: StageIndex): RideSyncState {
  let next: RideSyncState = { ...state, lastExperimentOutcome: null };

  if (target === 0) {
    return createInitialRideSyncState({
      redisOnline: state.redisOnline,
      kafkaOnline: state.kafkaOnline,
    });
  }

  if (target >= 1) {
    next.stage = 1;
    next.status = 'requested';
    next.matchedCandidate = 'driver_demo_A';
    if (next.redisOnline) {
      const l1 = appendLog(next, 'Redis', 'info', 'GEOSEARCH drivers:geo → fallback ready via MongoDB $near (2dsphere)');
      next = { ...next, ...l1 };
    } else {
      const l1 = appendLog(next, 'Redis', 'warn', 'Redis offline → matching fell back cleanly to MongoDB $near');
      next = { ...next, ...l1 };
    }
    const l2 = next.kafkaOnline
      ? appendLog(next, 'Kafka', 'ok', 'Published ride.requested → topic "ride-events" (key: ride_demo_01)')
      : appendLog(next, 'Kafka', 'warn', 'Kafka offline → skipped ride.requested publish; ride stays persisted');
    next = { ...next, ...l2 };
  }

  if (target >= 2) {
    next.stage = 2;
    next.status = 'accepted';
    next.assignedDriver = 'driver_demo_A';
    const l1 = appendLog(
      next,
      'MongoDB',
      'ok',
      'Txn committed: Ride(requested→accepted) + Driver(available→busy) for driver_demo_A',
    );
    next = { ...next, ...l1 };
    if (next.kafkaOnline) {
      const l2 = appendLog(next, 'Socket.IO', 'ok', 'Consumer bridged ride.accepted → room ride:ride_demo_01');
      next = { ...next, ...l2 };
    } else {
      const l2 = appendLog(next, 'Kafka', 'warn', 'Kafka offline → ride.accepted skipped; DB state remains accepted');
      next = { ...next, ...l2 };
    }
  }

  if (target >= 3) {
    next.stage = 3;
    next.status = 'started';
    const l1 = appendLog(next, 'REST', 'ok', 'PATCH /api/rides/ride_demo_01/start → status: "started"');
    next = { ...next, ...l1 };
    const l2 = next.redisOnline
      ? appendLog(next, 'Socket.IO', 'info', 'driver_location_update cached in ride:ride_demo_01:driver-location (TTL 120s)')
      : appendLog(next, 'Socket.IO', 'info', 'driver_location_update broadcast directly (Redis live-location cache skipped)');
    next = { ...next, ...l2 };
  }

  if (target >= 4) {
    next.stage = 4;
    next.status = 'completed';
    next.paymentStatus = 'pending';
    const l1 = appendLog(next, 'MongoDB', 'ok', 'Txn committed: Ride(started→completed) + Driver(busy→available)');
    next = { ...next, ...l1 };
    const l2 = next.kafkaOnline
      ? appendLog(next, 'Kafka', 'ok', 'Published ride.completed → topic "ride-events"')
      : appendLog(next, 'Kafka', 'warn', 'Kafka offline → skipped ride.completed; completion stays durable in MongoDB');
    next = { ...next, ...l2 };
  }

  if (target >= 5) {
    next.stage = 5;
    next.status = 'completed';
    next.paymentStatus = 'success';
    next.idempotencyKey = next.idempotencyKey ?? 'idem_demo_01';
    next.providerReference = next.providerReference ?? 'sim_ref_demo_01';
    next.paymentSettlementCount = Math.max(1, next.paymentSettlementCount);
    const l1 = appendLog(
      next,
      'Payment',
      'ok',
      `Settled once via simulatedPaymentProvider (Idempotency-Key: ${next.idempotencyKey})`,
    );
    next = { ...next, ...l1 };
    const l2 = next.kafkaOnline
      ? appendLog(next, 'Socket.IO', 'ok', 'Consumer bridged payment.success → payment_status_updated')
      : appendLog(next, 'Kafka', 'warn', 'Kafka offline → payment settled in MongoDB; socket push skipped');
    next = { ...next, ...l2 };
  }

  return next;
}

export function rideSyncReducer(state: RideSyncState, action: RideSyncAction): RideSyncState {
  switch (action.type) {
    case 'RESET':
      return createInitialRideSyncState({
        redisOnline: state.redisOnline,
        kafkaOnline: state.kafkaOnline,
      });

    case 'SET_STAGE':
      return advanceToStage(state, action.stage);

    case 'STEP_NEXT': {
      const nextStage = state.stage < 5 ? ((state.stage + 1) as StageIndex) : 0;
      return advanceToStage(state, nextStage);
    }

    case 'RACE_ACCEPT': {
      const driverA = action.driverA ?? 'driver_demo_A';
      const driverB = action.driverB ?? 'driver_demo_B';
      let next = createInitialRideSyncState({
        redisOnline: state.redisOnline,
        kafkaOnline: state.kafkaOnline,
      });
      next = {
        ...next,
        stage: 2,
        status: 'accepted',
        matchedCandidate: driverA,
        assignedDriver: driverA,
        lastExperimentOutcome: `Race resolved: ${driverA} won the atomic findOneAndUpdate({ status: "requested" }); ${driverB} received HTTP 409 Conflict.`,
      };
      const l1 = appendLog(
        next,
        'MongoDB',
        'ok',
        `${driverA} matched { _id: "ride_demo_01", status: "requested" } → 200 accepted`,
      );
      next = { ...next, ...l1 };
      const l2 = appendLog(
        next,
        'Guard',
        'rejected',
        `${driverB} received null from findOneAndUpdate → 409 "Ride was already accepted by another driver"`,
      );
      next = { ...next, ...l2 };
      return next;
    }

    case 'SEND_PAYMENT_TWICE': {
      const key = action.key ?? 'idem_demo_01';
      let next = state.status === 'completed' ? { ...state } : advanceToStage(state, 4);
      const alreadySettledWithSameKey =
        next.paymentStatus === 'success' && next.idempotencyKey === key;

      if (!alreadySettledWithSameKey) {
        next = {
          ...next,
          stage: 5,
          status: 'completed',
          paymentStatus: 'success',
          idempotencyKey: key,
          providerReference: 'sim_ref_demo_01',
          paymentSettlementCount: 1,
        };
        const first = appendLog(
          next,
          'Payment',
          'ok',
          `Attempt #1 (key: ${key}) → atomic status: "pending" → "success" (charged once)`,
        );
        next = { ...next, ...first };
      }

      const replay = appendLog(
        next,
        'Guard',
        'info',
        `Attempt #2 (key: ${key}) → matched payment.idempotencyKey; replayed settled result (0 extra charges)`,
      );
      return {
        ...next,
        ...replay,
        lastExperimentOutcome: `Submitted Idempotency-Key "${key}" twice: settled ${next.paymentSettlementCount} time. Replay returned the existing payment record.`,
      };
    }

    case 'SKIP_STATE_ATTEMPT': {
      const current = state.status === 'idle' ? 'requested' : state.status;
      const attemptTarget: RideStatus = 'completed';
      const allowed = current === 'started';
      if (allowed) {
        // Move back to requested so the visitor clearly observes the invalid jump guard
        const next = createInitialRideSyncState({
          redisOnline: state.redisOnline,
          kafkaOnline: state.kafkaOnline,
        });
        const l1 = appendLog(
          next,
          'Guard',
          'rejected',
          `assertValidTransition("requested", "completed") → 400 Cannot transition ride from 'requested' to 'completed'`,
        );
        return {
          ...next,
          ...l1,
          lastExperimentOutcome:
            'Reset to "requested" and attempted jump to "completed": blocked with HTTP 400 by VALID_TRANSITIONS.',
        };
      }
      const l1 = appendLog(
        state,
        'Guard',
        'rejected',
        `assertValidTransition("${current}", "${attemptTarget}") → 400 Cannot transition ride from '${current}' to '${attemptTarget}'`,
      );
      return {
        ...state,
        ...l1,
        lastExperimentOutcome: `Blocked transition "${current}" → "completed": allowed from "${current}" is [${VALID_TRANSITIONS[current].join(', ') || 'none'}].`,
      };
    }

    case 'TOGGLE_REDIS': {
      const redisOnline = !state.redisOnline;
      const l1 = appendLog(
        state,
        'Redis',
        redisOnline ? 'ok' : 'warn',
        redisOnline
          ? 'Redis restored → status cache (30s TTL) & drivers:geo active'
          : 'Redis offline → API stays up; matching & status reads fall back to MongoDB',
      );
      return {
        ...state,
        ...l1,
        redisOnline,
        lastExperimentOutcome: redisOnline
          ? 'Redis is back online.'
          : 'Redis is offline: driver matching falls back to MongoDB $near and live location skips caching.',
      };
    }

    case 'TOGGLE_KAFKA': {
      const kafkaOnline = !state.kafkaOnline;
      const l1 = appendLog(
        state,
        'Kafka',
        kafkaOnline ? 'ok' : 'warn',
        kafkaOnline
          ? 'Kafka producer reconnected (in real server, requires restart after send failure)'
          : 'Kafka offline → isProducerConnected=false; REST API keeps serving from MongoDB without blocking',
      );
      return {
        ...state,
        ...l1,
        kafkaOnline,
        lastExperimentOutcome: kafkaOnline
          ? 'Kafka is back online (note: real RideSync producer requires restart to reconnect after a send failure).'
          : 'Kafka is offline: MongoDB commits succeed normally, event publish is skipped without throwing.',
      };
    }

    default:
      return state;
  }
}
