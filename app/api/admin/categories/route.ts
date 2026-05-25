import { connectDB } from '@/lib/mongodb';

function verifyAdminToken(token: string | null): boolean {
  return token !== null && token.length > 0;
}

// GET - Fetch all categories (admin)
export async function GET(request: Request) {
  try {
    const token = request.headers.get('x-admin-token');
    if (!verifyAdminToken(token)) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await connectDB();
    const categories = await db.collection('categories').find({}).toArray();
    return Response.json({ categories }, { status: 200 });
  } catch (error) {
    console.error('Error fetching categories:', error);
    return Response.json({ error: 'Failed to fetch categories' }, { status: 500 });
  }
}

// POST - Create new category
export async function POST(request: Request) {
  try {
    const token = request.headers.get('x-admin-token');
    if (!verifyAdminToken(token)) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await connectDB();
    const data = await request.json();

    // Validate required fields
    if (!data.name || data.name.trim() === '') {
      return Response.json(
        { error: 'Category name is required' },
        { status: 400 }
      );
    }

    const newCategory = {
      name: data.name.trim(),
      description: data.description || '',
      slug: data.name.toLowerCase().replace(/\s+/g, '-'),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await db.collection('categories').insertOne(newCategory);

    return Response.json(
      { success: true, category: { _id: result.insertedId.toString(), ...newCategory } },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating category:', error);
    return Response.json({ error: 'Failed to create category' }, { status: 500 });
  }
}
