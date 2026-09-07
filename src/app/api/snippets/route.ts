import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/snippets
export async function GET() {
  try {
    const snippets = await prisma.snippet.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(snippets);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: 'Failed to fetch snippets' },
      { status: 500 }
    );
  }
}

// POST /api/snippets
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, description, code } = body;

    if (!name || !description || !code) {
      return NextResponse.json(
        { error: 'Name, description and code are required' },
        { status: 400 }
      );
    }

    const snippet = await prisma.snippet.create({
      data: { name, description, code },
    });

    return NextResponse.json(snippet, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: 'Failed to create snippet' },
      { status: 500 }
    );
  }
}