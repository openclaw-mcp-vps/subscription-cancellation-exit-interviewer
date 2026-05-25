import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ExitIQ — Automated Exit Interviews for Subscription Cancellations',
  description: 'Trigger smart surveys when users cancel, analyze responses with AI, and identify retention opportunities to reduce churn.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b3fcdb59-672a-4718-9e9d-a40b814d7a8e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
