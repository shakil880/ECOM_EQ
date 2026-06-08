import { connectDB } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const db = await connectDB();

    // Try to parse as ObjectId if it looks like a MongoDB ObjectId
    let product;
    try {
      product = await db.collection('products').findOne({
        _id: new ObjectId(id),
      });
    } catch {
      // If not a valid ObjectId, return 404
      return Response.json({ error: 'Product not found' }, { status: 404 });
    }

    if (!product) {
      return Response.json({ error: 'Product not found' }, { status: 404 });
    }

    // Convert ObjectId to string for JSON serialization
    return Response.json(
      {
        product: {
          ...product,
          _id: product._id.toString(),
        },
      },
      {
        status: 200,
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
        },
      }
    );
  } catch (error) {
    console.error('Error fetching product:', error);
    return Response.json({ error: 'Failed to fetch product' }, { status: 500 });
  }
}
