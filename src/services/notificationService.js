const SW_PATH = '/sw.js'

export function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(SW_PATH).catch(() => {})
  })
}

export async function triggerLocalNotification(title, body) {
  if (!('Notification' in window) || !('serviceWorker' in navigator)) {
    return { ok: false, message: 'Notifications are not supported here.' }
  }

  let permission = Notification.permission
  if (permission !== 'granted') {
    permission = await Notification.requestPermission()
  }

  if (permission !== 'granted') {
    return { ok: false, message: 'Notification permission was denied.' }
  }

  const registration = await navigator.serviceWorker.ready
  await registration.showNotification(title, {
    body,
    icon: '/favicon.svg',
    badge: '/favicon.svg',
    tag: 'healthcare-alert',
  })

  return { ok: true, message: 'Notification sent successfully.' }
}
