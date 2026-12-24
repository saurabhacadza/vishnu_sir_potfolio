import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Why Vidyabhumi',
  description: 'Explore Vidyabhumi’s teaching approach, personal attention and practice support for school and entrance exam learners.',
}

export default function UniqueLayout({ children }: { children: React.ReactNode }) {
  return children
}
