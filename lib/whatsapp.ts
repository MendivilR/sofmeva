export function whatsappHref(number: string | null | undefined, prefill: string) {
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(prefill)}` : undefined;
}
