function sanitizeMessage(raw) {
  let clean = '';
  for (let i = 0; i < raw.length; i += 1) {
    const code = raw.charCodeAt(i);
    clean += code < 32 || code === 127 ? ' ' : raw[i];
  }
  return clean.slice(0, 1000);
}

export default function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  // Read and validate server-side WhatsApp number
  const whatsappNumber = (process.env.WHATSAPP_NUMBER || '').trim();
  const isNumberValid = /^\d{10,15}$/.test(whatsappNumber);

  if (req.method === 'POST') {
    res.setHeader('Cache-Control', 'no-store');

    const contentType = String(req.headers?.['content-type'] || '')
      .split(';')[0]
      .trim()
      .toLowerCase();

    if (contentType !== 'application/json') {
      return res.status(415).json({
        error: 'Content-Type must be application/json.',
      });
    }

    if (!isNumberValid) {
      return res.status(500).json({
        error: 'WhatsApp service is temporarily unavailable.',
      });
    }

    let body = req.body;
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch {
        return res.status(400).json({ error: 'Invalid JSON request body.' });
      }
    }

    if (!body || typeof body.message !== 'string') {
      return res.status(400).json({
        error: 'Please provide a valid enquiry message.',
      });
    }

    // Slice to 1,000 chars before sanitising to avoid processing oversized strings
    const cleanMessage = sanitizeMessage(body.message.slice(0, 1000)).trim();
    if (!cleanMessage) {
      return res.status(400).json({
        error: 'Enquiry message cannot be empty.',
      });
    }

    const whatsappUrl = new URL(`https://wa.me/${whatsappNumber}`);
    whatsappUrl.searchParams.set('text', cleanMessage);

    return res.status(200).json({ url: whatsappUrl.toString() });
  }

  // GET behaviour — preserve existing redirect integration
  if (!isNumberValid) {
    return res.status(500).send('WhatsApp service is temporarily unavailable.');
  }

  const defaultMessage =
    'Hello RD Ethnic Wear, I would like to know more about your saree collections.';

  const rawMessage = req.query?.message;
  const message =
    typeof rawMessage === 'string'
      ? sanitizeMessage(rawMessage)
      : defaultMessage;

  const whatsappUrl = new URL(`https://wa.me/${whatsappNumber}`);
  whatsappUrl.searchParams.set('text', message);

  return res.redirect(302, whatsappUrl.toString());
}
