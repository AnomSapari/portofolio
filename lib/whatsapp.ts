export const whatsappNumber = process.env.NEXT_PUBLIC_WA_NUMBER || "628XXXXXXXXXX";

export function whatsappHref(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
