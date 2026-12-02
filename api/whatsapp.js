
export default function handler(req, res) {
    // Allow only GET requests
    if (req.method !== 'GET') {
        return res.status(405).send('Method Not Allowed');
    }

    // Read WhatsApp number from server environment variable
    const whatsappNumber = process.env.WHATSAPP_NUMBER;

    if (!whatsappNumber) {
        return res.status(500).send('WhatsApp number is not configured.');
    }

    // Validate the configured number
    if (!/^\d{10,15}$/.test(whatsappNumber)) {
        return res.status(500).send('Invalid WhatsApp configuration.');
    }

    // Get customer enquiry message
    const message =
        typeof req.query.message === 'string'
            ? req.query.message.slice(0, 1000)
            : 'Hello RD Ethnic Wear, I would like to know more about your saree collections.';

    // Build WhatsApp destination URL
    const whatsappUrl = new URL(
        `https://wa.me/${whatsappNumber}`
    );

    whatsappUrl.searchParams.set('text', message);

    // Redirect customer to WhatsApp
    return res.redirect(302, whatsappUrl.toString());
}
