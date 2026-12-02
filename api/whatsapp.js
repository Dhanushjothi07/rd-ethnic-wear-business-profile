
export default function handler(req, res) {
    // Allow only GET requests
    if (req.method !== 'GET') {
        res.setHeader('Allow', 'GET');
        return res.status(405).send('Method Not Allowed');
    }

    // Read and validate server-side WhatsApp number
    const whatsappNumber = (
        process.env.WHATSAPP_NUMBER || ''
    ).trim();

    if (!/^\d{10,15}$/.test(whatsappNumber)) {
        return res.status(500).send(
            'WhatsApp service is temporarily unavailable.'
        );
    }

    // Default customer enquiry message
    const defaultMessage =
        'Hello RD Ethnic Wear, I would like to know more about your saree collections.';

    // Read and sanitise customer message
    const rawMessage = req.query.message;

    const message =
        typeof rawMessage === 'string'
            ? rawMessage
                .replace(/[\u0000-\u001F\u007F]/g, ' ')
                .slice(0, 1000)
            : defaultMessage;

    // Build a fixed WhatsApp destination
    const whatsappUrl = new URL(
        `https://wa.me/${whatsappNumber}`
    );

    whatsappUrl.searchParams.set('text', message);

    // Redirect customer to WhatsApp
    return res.redirect(302, whatsappUrl.toString());
}
