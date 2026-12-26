import crypto from 'node:crypto';
import { Router, type Request, type Response } from 'express';
import { Resend } from 'resend';
import { z } from 'zod';
import { getMongoStatus } from '../config/db.js';
import { ContactMessage } from '../models/ContactMessage.js';

const router = Router();

const contactPayloadSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  message: z.string().trim().min(10, 'Please include at least 10 characters.').max(3000),
  website: z.string().optional(), // honeypot
});

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function hashIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  const raw =
    (Array.isArray(forwarded) ? forwarded[0] : forwarded?.split(',')[0]?.trim()) ||
    req.ip ||
    'unknown';
  return crypto.createHash('sha256').update(raw).digest('hex').slice(0, 16);
}

// Sliding-window in-memory fallback (works alongside MongoDB persistent check on multi-instance hosts)
const rateBucket = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

async function isRateLimited(ipHash: string): Promise<boolean> {
  const now = Date.now();
  const windowStart = now - WINDOW_MS;

  if (getMongoStatus()) {
    try {
      const recentCount = await ContactMessage.countDocuments({
        ipHash,
        createdAt: { $gte: new Date(windowStart) },
      });
      if (recentCount >= MAX_REQUESTS) return true;
    } catch {
      // Fall through to in-memory bucket
    }
  }

  const hits = (rateBucket.get(ipHash) ?? []).filter((ts) => ts > windowStart);
  if (hits.length >= MAX_REQUESTS) return true;
  hits.push(now);
  rateBucket.set(ipHash, hits);
  return false;
}

router.post('/', async (req: Request, res: Response) => {
  const parsed = contactPayloadSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      success: false,
      error: parsed.error.issues[0]?.message ?? 'Please check the form fields.',
    });
    return;
  }

  // Silently accept honeypot triggers without sending email
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    res.status(200).json({ success: true, message: 'Message sent.' });
    return;
  }

  const ipHash = hashIp(req);
  if (await isRateLimited(ipHash)) {
    res.status(429).json({
      success: false,
      error: 'Too many messages sent recently. Please try again in a few minutes or email directly.',
    });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || 'preksha.samik.patel@gmail.com';
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev';

  if (!apiKey) {
    if (getMongoStatus()) {
      await ContactMessage.create({
        name: parsed.data.name,
        email: parsed.data.email,
        message: parsed.data.message,
        ipHash,
        deliveryStatus: 'unconfigured',
      }).catch(() => undefined);
    }
    res.status(503).json({
      success: false,
      error: 'Email delivery is not configured on this server yet. Please use the direct email link below.',
    });
    return;
  }

  const safeName = escapeHtml(parsed.data.name);
  const safeEmail = escapeHtml(parsed.data.email);
  const safeMessage = escapeHtml(parsed.data.message).replace(/\n/g, '<br />');

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: parsed.data.email,
      subject: `Portfolio inquiry from ${parsed.data.name}`,
      html: `
        <div style="font-family: system-ui, sans-serif; line-height: 1.5; color: #111;">
          <h2>New message from your portfolio</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <hr />
          <p>${safeMessage}</p>
        </div>
      `,
    });

    if (error || !data?.id) {
      if (getMongoStatus()) {
        await ContactMessage.create({
          name: parsed.data.name,
          email: parsed.data.email,
          message: parsed.data.message,
          ipHash,
          deliveryStatus: 'failed',
        }).catch(() => undefined);
      }
      res.status(502).json({
        success: false,
        error: 'Could not deliver message right now. Please try again or email directly.',
      });
      return;
    }

    if (getMongoStatus()) {
      await ContactMessage.create({
        name: parsed.data.name,
        email: parsed.data.email,
        message: parsed.data.message,
        ipHash,
        deliveryStatus: 'accepted',
        providerId: data.id,
      }).catch(() => undefined);
    }

    res.status(200).json({
      success: true,
      message: 'Message sent.',
    });
  } catch (err) {
    console.error('[contact] Resend error:', (err as Error).message);
    res.status(502).json({
      success: false,
      error: 'Could not deliver message right now. Please try again or email directly.',
    });
  }
});

export default router;
