// Keep link destinations on this origin, including browser handling of backslashes.
export function localNextPath (path) {
  if (!path || !path.startsWith('/') || path.startsWith('//') || path.includes('\\')) {
    return '/'
  }
  // URL parsing removes tabs and newlines before recognizing a network-path URL.
  if (new URL(path, 'https://dekart.invalid').origin !== 'https://dekart.invalid') {
    return '/'
  }
  return path
}

// The JWT subject is display-only; the server verifies the token after Continue.
export function emailFromLink (token) {
  try {
    const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    const { sub } = JSON.parse(atob(payload))
    return typeof sub === 'string' ? sub : ''
  } catch {
    return ''
  }
}
