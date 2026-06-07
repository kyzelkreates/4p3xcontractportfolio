export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' });
  const { TEXTBEE_API_KEY, TEXTBEE_DEVICE_ID, TEXTBEE_RECIPIENT_PHONE } = process.env;
  if (!TEXTBEE_API_KEY || !TEXTBEE_DEVICE_ID || !TEXTBEE_RECIPIENT_PHONE) {
    return res.status(200).json({ ok: false, configured: false, message: 'TextBee is not configured. Lead should remain saved locally or in the connected backend.' });
  }
  // Add TextBee API integration here in Base44/Vercel using server-side env vars only.
  return res.status(200).json({ ok: true, configured: true, message: 'Server route ready. Connect TextBee send call server-side only.' });
}
