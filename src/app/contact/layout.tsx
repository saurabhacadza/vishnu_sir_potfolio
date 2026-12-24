import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Contact the Vidyabhumi team for course enquiries, counselling and admission guidance.',
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
