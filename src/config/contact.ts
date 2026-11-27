export const contactConfig = {
  // Use digits only, including the country code.
  whatsappNumber: '5491173667901',
  calendarBookingUrl:
    import.meta.env.VITE_GOOGLE_CALENDAR_BOOKING_URL ??
    'https://calendar.app.google/MrZrCrh13ncweMap6',
  calendarEmbedUrl: import.meta.env.VITE_GOOGLE_CALENDAR_EMBED_URL ?? '',
  whatsappMessage: 'Hola, vi tu página y me gustaría consultar por clases de inglés personalizadas.',
} as const

export function getWhatsAppUrl(): string | undefined {
  const phone = contactConfig.whatsappNumber.replace(/\D/g, '')
  if (phone.length < 8 || phone.length > 15) return undefined

  const query = new URLSearchParams({ text: contactConfig.whatsappMessage })
  return `https://wa.me/${phone}?${query.toString()}`
}

export function getCalendarEmbedUrl(): string | undefined {
  const value = contactConfig.calendarEmbedUrl.trim()
  if (!value) return undefined

  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' || url.hostname !== 'calendar.google.com') return undefined
    return url.toString()
  } catch {
    return undefined
  }
}

export function getCalendarBookingUrl(): string | undefined {
  const value = contactConfig.calendarBookingUrl.trim()
  if (!value) return undefined

  try {
    const url = new URL(value)
    if (
      url.protocol !== 'https:' ||
      !['calendar.app.google', 'calendar.google.com'].includes(url.hostname)
    ) return undefined
    return url.toString()
  } catch {
    return undefined
  }
}
