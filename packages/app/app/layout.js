import './globals.css'

export const metadata = {
  title: 'CVE-2025-66478 Monorepo Hoisting Test',
  description: 'Test application for monorepo hoisting issues',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
