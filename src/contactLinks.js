export const EMAIL = 'alekseevaalena442@gmail.com'
export const WHATSAPP_PHONE = '79142364278'
export const TELEGRAM_USERNAME = 'al_v1k'

export function telegramUrl(text = '') {
  const base = `https://t.me/${TELEGRAM_USERNAME}`
  return text ? `${base}?text=${encodeURIComponent(text)}` : base
}

export function whatsappUrl(text = '') {
  const base = `https://wa.me/${WHATSAPP_PHONE}`
  return text ? `${base}?text=${encodeURIComponent(text)}` : base
}

export function mailtoUrl(subject = '', body = '') {
  const params = []
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`)
  if (body) params.push(`body=${encodeURIComponent(body)}`)
  return `mailto:${EMAIL}${params.length ? `?${params.join('&')}` : ''}`
}
