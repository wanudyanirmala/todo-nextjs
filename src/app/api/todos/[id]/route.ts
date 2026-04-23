import { NextRequest, NextResponse } from 'next/server'
import { todos } from '@/lib/mock-data'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const todo = todos.find((t) => t.id === Number(id))

  if (!todo) {
    return NextResponse.json(
      {
        error: {
          code: 'NOT_FOUND',
          message: `Todo with id '${id}' not found`,
          status: 404,
        },
      },
      { status: 404 }
    )
  }

  return NextResponse.json({ data: todo })
}