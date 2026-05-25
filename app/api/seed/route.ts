import { connectDB } from '@/lib/mongodb';

/**
 * Seed endpoint - Deprecated
 * This endpoint is no longer used as all data comes from the MongoDB backend
 * Usage: POST /api/seed (returns 410 Gone)
 */
export async function POST(request: Request) {
  return Response.json(
    { 
      error: 'Seed endpoint deprecated',
      message: 'All data is now managed directly in MongoDB. Please use the admin API to add products and categories.',
    },
    { status: 410 }
  );
}

// GET - Check seed status
export async function GET() {
  try {
    const db = await connectDB();
    const count = await db.collection('products').countDocuments();

    return Response.json(
      {
        seeded: count > 0,
        productCount: count,
        message: count > 0 
          ? `Database has ${count} products` 
          : 'Database is empty. Send POST with Bearer token to seed.',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Seed check error:', error);
    return Response.json(
      { error: 'Failed to check seed status' },
      { status: 500 }
    );
  }
}
