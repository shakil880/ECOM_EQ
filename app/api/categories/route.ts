import { connectDB } from '@/lib/mongodb';

// GET - Fetch all categories (public endpoint)
export async function GET() {
  try {
    const db = await connectDB();
    const categories = await db.collection('categories').find({}).toArray();
    return Response.json({ categories }, { status: 200 });
  } catch (error) {
    console.error('Error fetching categories:', error);
    return Response.json({ error: 'Failed to fetch categories' }, { status: 500 });
  }
}
