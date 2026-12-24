import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Student Testimonials',
  description: 'Hear students and parents share their experiences with Vidyabhumi.',
}

export default function TestimonialsLayout({ children }: { children: React.ReactNode }) {
  return children
}
