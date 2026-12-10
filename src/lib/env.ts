const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER;

if (!whatsappNumber || !/^\d{10,15}$/.test(whatsappNumber)) {
  throw new Error(
    'VITE_WHATSAPP_NUMBER must be set to digits only in international format, e.g. 2348000000000. See .env.example.',
  );
}

export const env = { whatsappNumber };
