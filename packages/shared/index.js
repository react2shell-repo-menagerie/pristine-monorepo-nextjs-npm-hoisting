export function getGreeting() {
  return 'CVE-2025-66478 Test Application (Monorepo Hoisting Issue)'
}

export function formatDate(date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date)
}
