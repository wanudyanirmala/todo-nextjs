import { NextResponse } from 'next/server'

export function GET() {
  return NextResponse.json({
    name: 'Todo API',
    version: 'v1',
    resources: {
      todos: '/api/todos',
    },
  })
}