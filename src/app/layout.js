import './globals.css'
export const metadata = { title: 'Portfolio', description: 'Awwwards portfolio template' }
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
