import { connectDB } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

function verifyAdminToken(token: string | null): boolean {
  return token !== null && token.length > 0;
}

// GET - Fetch single category
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const token = request.headers.get('x-admin-token');
    if (!verifyAdminToken(token)) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Validate ObjectId format
    if (!ObjectId.isValid(id)) {
      return Response.json({ error: 'Invalid category ID format' }, { status: 400 });
    }

    const db = await connectDB();
    const category = await db.collection('categories').findOne({
      _id: new ObjectId(id),
    });

    if (!category) {
      return Response.json({ error: 'Category not found' }, { status: 404 });
    }

    // Convert ObjectId to string for JSON serialization
    return Response.json(
      {
        category: {
          ...category,
          _id: category._id.toString(),
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error fetching category:', error);
    return Response.json({ error: 'Failed to fetch category', details: String(error) }, { status: 500 });
  }
}

// PUT - Update category
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const token = request.headers.get('x-admin-token');
    if (!verifyAdminToken(token)) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await connectDB();
    const data = await request.json();

    if (!data.name || data.name.trim() === '') {
      return Response.json(
        { error: 'Category name is required' },
        { status: 400 }
      );
    }

    // Validate ObjectId format
    if (!ObjectId.isValid(id)) {
      return Response.json({ error: 'Invalid category ID format' }, { status: 400 });
    }

    const result = await db.collection('categories').findOneAndUpdate(
      { _id: new ObjectId(id) },
      {
        $set: {
          name: data.name.trim(),
          description: data.description || '',
          slug: data.name.toLowerCase().replace(/\s+/g, '-'),
          updatedAt: new Date(),
        },
      },
      { returnDocument: 'after' }
    );

    // findOneAndUpdate returns the document directly when successful
    if (!result || !result._id) {
      return Response.json({ error: 'Category not found' }, { status: 404 });
    }

    // Convert ObjectId to string for JSON serialization
    return Response.json(
      {
        success: true,
        category: {
          ...result,
          _id: result._id.toString(),
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error updating category:', error);
    return Response.json({ error: 'Failed to update category', details: String(error) }, { status: 500 });
  }
}

// DELETE - Delete category
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const token = request.headers.get('x-admin-token');
    if (!verifyAdminToken(token)) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await connectDB();
    const result = await db.collection('categories').deleteOne({
      _id: new ObjectId(id),
    });

    if (result.deletedCount === 0) {
      return Response.json({ error: 'Category not found' }, { status: 404 });
    }

    return Response.json(
      { success: true, message: 'Category deleted' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error deleting category:', error);
    return Response.json({ error: 'Failed to delete category' }, { status: 500 });
  }
}
