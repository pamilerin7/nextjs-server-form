import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

type Params = {
  params: Promise<{ id: string }>;
};

// GET /api/snippets/:id
export async function GET(request: NextRequest, { params }: Params) {
  try {
    const { id } = await params;

    const snippet = await prisma.snippet.findUnique({
      where: { id },
    });

    if (!snippet) {
      return NextResponse.json(
        { error: 'Snippet not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(snippet);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: 'Failed to fetch snippet' },
      { status: 500 }
    );
  }
}

// PUT /api/snippets/:id
export async function PUT(request: NextRequest, { params }: Params) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { name, description, code } = body;

    if (!name || !description || !code) {
      return NextResponse.json(
        { error: 'Name, description and code are required' },
        { status: 400 }
      );
    }

    const snippet = await prisma.snippet.update({
      where: { id },
      data: { name, description, code },
    });

    return NextResponse.json(snippet);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: 'Failed to update snippet' },
      { status: 500 }
    );
  }
}

// DELETE /api/snippets/:id
export async function DELETE(request: NextRequest, { params }: Params) {
  try {
    const { id } = await params;

    await prisma.snippet.delete({
      where: { id },
    });

    return NextResponse.json({ message: 'Snippet deleted successfully' });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: 'Failed to delete snippet' },
      { status: 500 }
    );
  }
}