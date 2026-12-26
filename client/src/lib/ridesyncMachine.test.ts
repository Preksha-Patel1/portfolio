import { describe, expect, it } from 'vitest';
import { createInitialRideSyncState, rideSyncReducer } from './ridesyncMachine';

describe('rideSyncReducer', () => {
  it('advances cleanly through the full 6-stage lifecycle', () => {
    let state = createInitialRideSyncState();
    expect(state.status).toBe('requested');

    state = rideSyncReducer(state, { type: 'SET_STAGE', stage: 1 });
    expect(state.matchedCandidate).toBe('driver_demo_A');

    state = rideSyncReducer(state, { type: 'SET_STAGE', stage: 2 });
    expect(state.status).toBe('accepted');
    expect(state.assignedDriver).toBe('driver_demo_A');

    state = rideSyncReducer(state, { type: 'SET_STAGE', stage: 3 });
    expect(state.status).toBe('started');

    state = rideSyncReducer(state, { type: 'SET_STAGE', stage: 4 });
    expect(state.status).toBe('completed');
    expect(state.paymentStatus).toBe('pending');

    state = rideSyncReducer(state, { type: 'SET_STAGE', stage: 5 });
    expect(state.paymentStatus).toBe('success');
    expect(state.paymentSettlementCount).toBe(1);
  });

  it('resolves two concurrent accept attempts to exactly one winner and one 409', () => {
    const initial = createInitialRideSyncState();
    const next = rideSyncReducer(initial, {
      type: 'RACE_ACCEPT',
      driverA: 'driver_demo_A',
      driverB: 'driver_demo_B',
    });

    expect(next.status).toBe('accepted');
    expect(next.assignedDriver).toBe('driver_demo_A');
    expect(next.log.some((entry) => entry.kind === 'rejected' && entry.message.includes('409'))).toBe(true);
  });

  it('settles payment only once when the same Idempotency-Key is submitted twice', () => {
    const initial = createInitialRideSyncState();
    const afterFirst = rideSyncReducer(initial, { type: 'SEND_PAYMENT_TWICE', key: 'idem_test_1' });
    const afterSecond = rideSyncReducer(afterFirst, { type: 'SEND_PAYMENT_TWICE', key: 'idem_test_1' });

    expect(afterFirst.paymentSettlementCount).toBe(1);
    expect(afterSecond.paymentSettlementCount).toBe(1);
    expect(afterSecond.idempotencyKey).toBe('idem_test_1');
    expect(afterSecond.log[0]?.message).toContain('0 extra charges');
  });

  it('rejects skipping from requested directly to completed', () => {
    const initial = createInitialRideSyncState();
    const next = rideSyncReducer(initial, { type: 'SKIP_STATE_ATTEMPT' });

    expect(next.status).toBe('requested');
    expect(next.log[0]?.kind).toBe('rejected');
    expect(next.log[0]?.message).toContain("Cannot transition ride from 'requested' to 'completed'");
  });

  it('degrades gracefully when Redis or Kafka is toggled offline', () => {
    let state = createInitialRideSyncState();
    state = rideSyncReducer(state, { type: 'TOGGLE_REDIS' });
    state = rideSyncReducer(state, { type: 'TOGGLE_KAFKA' });

    expect(state.redisOnline).toBe(false);
    expect(state.kafkaOnline).toBe(false);

    state = rideSyncReducer(state, { type: 'SET_STAGE', stage: 2 });
    expect(state.status).toBe('accepted');
    expect(state.log.some((entry) => entry.source === 'Kafka' && entry.kind === 'warn')).toBe(true);
    expect(state.log.some((entry) => entry.source === 'MongoDB' && entry.kind === 'ok')).toBe(true);
  });

  it('preserves offline toggles across reset', () => {
    let state = createInitialRideSyncState();
    state = rideSyncReducer(state, { type: 'TOGGLE_REDIS' });
    state = rideSyncReducer(state, { type: 'SET_STAGE', stage: 3 });
    state = rideSyncReducer(state, { type: 'RESET' });

    expect(state.stage).toBe(0);
    expect(state.status).toBe('requested');
    expect(state.redisOnline).toBe(false);
  });
});
