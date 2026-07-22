import { kv } from '@vercel/kv';

const KEY = 'petty-cash-state-v1';
const PW_KEY = 'petty-cash-password-v1';
const DEFAULT_STATE = { float: 1500, batches: [], payouts: [] };

// Shared-passphrase gate, not real auth: no accounts, no rate-limiting, plain string
// compare. Sufficient to keep casual/opportunistic visitors out of a small internal
// tool; not a defense against a determined attacker. Set APP_PASSWORD in the Vercel
// project's Environment Variables before this endpoint will serve anything.
//
// Two valid passwords, by design: the team's current password (stored in Redis,
// changeable in-app by anyone logged in) and APP_PASSWORD itself, which always keeps
// working as an owner-level recovery key — only settable via Vercel, so there's a way
// back in if the team password is ever forgotten.
export async function checkPassword(provided) {
  if (!provided) return false;
  const recovery = process.env.APP_PASSWORD;
  if (recovery && provided === recovery) return true;
  const current = await kv.get(PW_KEY);
  return !!current && provided === current;
}

export default async function handler(req, res) {
  if (!process.env.APP_PASSWORD) {
    res.status(500).json({ error: 'Server not configured: set APP_PASSWORD in the Vercel project\'s Environment Variables.' });
    return;
  }
  if (!(await checkPassword(req.headers['x-app-password']))) {
    res.status(401).json({ error: 'unauthorized' });
    return;
  }

  try {
    if (req.method === 'GET') {
      const state = await kv.get(KEY);
      res.status(200).json(state || DEFAULT_STATE);
      return;
    }
    if (req.method === 'POST') {
      const body = req.body;
      if (!body || typeof body !== 'object' || !Array.isArray(body.batches) || !Array.isArray(body.payouts)) {
        res.status(400).json({ error: 'invalid state shape' });
        return;
      }
      await kv.set(KEY, body);
      res.status(200).json({ ok: true });
      return;
    }
    res.setHeader('Allow', 'GET, POST');
    res.status(405).json({ error: 'method not allowed' });
  } catch (err) {
    // most common cause: no KV database connected to this Vercel project yet
    res.status(500).json({
      error: 'Storage unavailable — connect a KV database to this project in the Vercel dashboard (Storage tab), then redeploy.',
      detail: String((err && err.message) || err)
    });
  }
}
