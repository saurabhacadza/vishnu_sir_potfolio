import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Explore classroom moments, celebrations and teaching activities at Vidyabhumi.',
}

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children
}
