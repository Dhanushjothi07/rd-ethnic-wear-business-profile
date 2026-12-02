export const getWhatsAppLink = (message = '') => {
    return `/api/whatsapp?message=${encodeURIComponent(message)}`;
};
