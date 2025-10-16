// This is a Server Component by default (SSG enabled)
import DashboardClient from './DashboardClient'

export const revalidate = 3600 // Rebuild page every hour (ISR)

export default async function DashboardPage() {
  // Fetch at build time (SSG)
  const res = await fetch('https://jsonplaceholder.typicode.com/comments', {
    next: { revalidate: 3600 } // optional incremental revalidation
  })
  const data = await res.json()

  // Pass only first 500 items
  const comments = data.slice(0, 500)

  return <DashboardClient initialData={comments} />
}
