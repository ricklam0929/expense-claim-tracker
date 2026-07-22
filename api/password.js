import { kv } from '@vercel/kv';
import { checkPassword } from './state.js';

const PW_KEY = 'petty-cash-password-v1';

// Lets anyone currently logged in (with either the current team password or the
// owner recovery key) set a new team password. No separate admin role — everyone
// who can already read/write the ledger can already do more damage than this.
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'method not allowed' });
    return;
  }
  if (!process.env.APP_PASSWORD) {
    res.status(500).json({ error: 'Server not configured: set APP_PASSWORD in the Vercel project\'s Environment Variables.' });
    return;
  }
  if (!(await checkPassword(req.headers['x-app-password']))) {
    res.status(401).json({ error: 'unauthorized' });
    return;
  }

  const newPassword = req.body && req.body.newPassword;
  if (!newPassword || typeof newPassword !== 'string' || newPassword.length < 4) {
    res.status(400).json({ error: 'Password must be at least 4 characters.' });
    return;
  }

  try {
    await kv.set(PW_KEY, newPassword);
    res.status(200).json({ ok: true });
  } catch (err) {
    res.status(500).json({
      error: 'Storage unavailable — try again in a moment.',
      detail: String((err && err.message) || err)
    });
  }
}
