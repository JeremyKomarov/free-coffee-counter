// WhatsApp click-to-send. The owner sends the message from their own WhatsApp.
// No WhatsApp API, no bot, no unofficial libraries.

export function getWhatsAppNumber() {
  return (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");
}

export function buildWhatsAppLink(message) {
  return `https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent(message)}`;
}

export function freeCoffeeMessage(shopName, cupsBought) {
  return `☕ Free coffee unlocked at ${shopName}! I bought ${cupsBought} cups, so the next one is on the house 🎉`;
}
