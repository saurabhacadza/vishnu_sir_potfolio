import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Vidyabhumi and its approach to concept-first Science and Mathematics teaching.',
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children
}
