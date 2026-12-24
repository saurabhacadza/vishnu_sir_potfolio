import type { Metadata } from 'next'
import NewsletterClient from './NewsletterClient'

export const metadata: Metadata = {
  title: 'The Thinking Student',
  description:
    'Read The Thinking Student, Vidyabhumi’s newsletter with problems, concepts and study insights for Mathematics and Biology learners.',
}

export default function NewsletterPage() {
  return <NewsletterClient />
}
