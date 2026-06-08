import { connectDB } from '@/lib/mongodb';
import { Product } from '@/types';
import { ObjectId } from 'mongodb';
import { parseAdminProductRequest, saveProductImage } from '@/lib/admin-product-upload';

function verifyAdminToken(token: string | null): boolean {
  // Basic token verification
  return token !== null && token.length > 0;
}

// GET - Fetch all products
export async function GET() {
  try {
    const db = await connectDB();
    const products = await db.collection('products').find({}).toArray();
    return Response.json({ products }, { status: 200 });
  } catch (error) {
    console.error('Error fetching products:', error);
    return Response.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}

// POST - Create new product
export async function POST(request: Request) {
  try {
    const token = request.headers.get('x-admin-token');
    if (!verifyAdminToken(token)) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await connectDB();
    const { data, imageFile } = await parseAdminProductRequest(request);

    // Validate required fields
    if (!data.name || !data.description || !data.price) {
      return Response.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const uploadedImage = imageFile ? await saveProductImage(imageFile) : '';
    const imageUrl = uploadedImage || (typeof data.image === 'string' ? data.image : '');

    const newProduct = {
      name: typeof data.name === 'string' ? data.name : '',
      description: typeof data.description === 'string' ? data.description : '',
      price: parseFloat(String(data.price ?? 0)),
      originalPrice: data.originalPrice ? parseFloat(String(data.originalPrice)) : parseFloat(String(data.price ?? 0)),
      image: imageUrl,
      images: Array.isArray(data.images) ? data.images : [imageUrl],
      category: typeof data.category === 'string' ? data.category : 'Electronics',
      rating: parseFloat(String(data.rating ?? 4.5)) || 4.5,
      reviews: parseInt(String(data.reviews ?? 0), 10) || 0,
      inStock: data.inStock === true || data.inStock === 'true' || true,
      featured: data.featured === true || data.featured === 'true' || false,
      sku: typeof data.sku === 'string' ? data.sku : `SKU-${new Date().getTime()}`,
      tags: Array.isArray(data.tags) ? data.tags : [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await db.collection('products').insertOne(newProduct);

    return Response.json(
      { success: true, product: { _id: result.insertedId.toString(), ...newProduct } },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating product:', error);
    return Response.json({ error: 'Failed to create product' }, { status: 500 });
  }
}
