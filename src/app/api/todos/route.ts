import { NextRequest, NextResponse } from 'next/server'
import { todos } from '@/lib/mock-data'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const title = searchParams.get('title')
  const completed = searchParams.get('completed')

  let filtered = [...todos]

  if (title) {
    filtered = filtered.filter((t) =>
      t.title.toLowerCase().includes(title.toLowerCase())
    )
  }

  if (completed !== null) {
    filtered = filtered.filter(
      (t) => t.completed === (completed === 'true')
    )
  }

  return NextResponse.json({
    data: filtered,
    meta: {
      total: filtered.length,
      filters: { title, completed },
    },
  })
}