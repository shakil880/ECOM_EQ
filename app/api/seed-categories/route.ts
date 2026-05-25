import { connectDB } from '@/lib/mongodb';

const DUMMY_CATEGORIES = [
  {
    name: 'Laptops',
    description: 'High-performance laptops for work and gaming',
    slug: 'laptops',
  },
  {
    name: 'Monitors',
    description: 'Display monitors in various sizes and resolutions',
    slug: 'monitors',
  },
  {
    name: 'Keyboards',
    description: 'Mechanical and ergonomic keyboards',
    slug: 'keyboards',
  },
  {
    name: 'Mice',
    description: 'Precision mice for gaming and productivity',
    slug: 'mice',
  },
  {
    name: 'Headphones',
    description: 'Audio headphones and earbuds',
    slug: 'headphones',
  },
];

export async function GET() {
  try {
    const db = await connectDB();
    const categoryCount = await db.collection('categories').countDocuments();
    return Response.json(
      {
        seeded: categoryCount > 0,
        categoryCount,
        message:
          categoryCount > 0
            ? 'Categories already seeded'
            : 'No categories found. Use POST to seed.',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error checking categories:', error);
    return Response.json({ error: 'Failed to check categories' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (authHeader !== 'Bearer seed-key-dev') {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await connectDB();
    const categoryCount = await db.collection('categories').countDocuments();

    if (categoryCount > 0) {
      return Response.json(
        { message: 'Categories already exist, skipping seed', categoryCount },
        { status: 200 }
      );
    }

    const categoriesToInsert = DUMMY_CATEGORIES.map((cat) => ({
      ...cat,
      createdAt: new Date(),
      updatedAt: new Date(),
    }));

    const result = await db.collection('categories').insertMany(categoriesToInsert);
    return Response.json(
      {
        success: true,
        message: 'Categories seeded successfully',
        insertedCount: result.insertedCount,
        insertedIds: result.insertedIds,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error seeding categories:', error);
    return Response.json({ error: 'Failed to seed categories' }, { status: 500 });
  }
}
