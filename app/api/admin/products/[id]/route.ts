import { connectDB } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';
import { parseAdminProductRequest, saveProductImage } from '@/lib/admin-product-upload';

function verifyAdminToken(token: string | null): boolean {
  return token !== null && token.length > 0;
}

// GET - Fetch single product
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
      return Response.json({ error: 'Invalid product ID format' }, { status: 400 });
    }

    const db = await connectDB();
    const product = await db.collection('products').findOne({
      _id: new ObjectId(id),
    });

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
      { status: 200 }
    );
  } catch (error) {
    console.error('Error fetching product:', error);
    return Response.json({ error: 'Failed to fetch product', details: String(error) }, { status: 500 });
  }
}

// PUT - Update product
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
    const { data, imageFile } = await parseAdminProductRequest(request);

    // Validate ObjectId format
    if (!ObjectId.isValid(id)) {
      return Response.json({ error: 'Invalid product ID format' }, { status: 400 });
    }

    // First verify the product exists
    const existingProduct = await db.collection('products').findOne({
      _id: new ObjectId(id),
    });

    if (!existingProduct) {
      return Response.json({ error: 'Product not found' }, { status: 404 });
    }

    const uploadedImage = imageFile ? await saveProductImage(imageFile) : '';
    const imageUrl = uploadedImage || (typeof data.image === 'string' ? data.image : existingProduct.image);

    const result = await db.collection('products').findOneAndUpdate(
      { _id: new ObjectId(id) },
      {
        $set: {
          name: data.name,
          description: typeof data.description === 'string' ? data.description : existingProduct.description,
          price: parseFloat(String(data.price ?? existingProduct.price ?? 0)),
          originalPrice: parseFloat(String(data.originalPrice ?? existingProduct.originalPrice ?? 0)),
          image: imageUrl,
          images: Array.isArray(data.images) ? data.images : [imageUrl],
          category: typeof data.category === 'string' ? data.category : existingProduct.category,
          rating: parseFloat(String(data.rating ?? existingProduct.rating ?? 4.5)) || 4.5,
          reviews: parseInt(String(data.reviews ?? existingProduct.reviews ?? 0), 10) || 0,
          inStock: data.inStock === true || data.inStock === 'true' || existingProduct.inStock === true,
          featured: data.featured === true || data.featured === 'true' || Boolean(existingProduct.featured),
          sku: typeof data.sku === 'string' ? data.sku : existingProduct.sku,
          tags: Array.isArray(data.tags) ? data.tags : existingProduct.tags || [],
          updatedAt: new Date(),
        },
      },
      { returnDocument: 'after' }
    );

    // findOneAndUpdate returns the document directly when successful
    if (!result || !result._id) {
      return Response.json({ error: 'Failed to update product' }, { status: 500 });
    }

    // Convert ObjectId to string for JSON serialization
    return Response.json(
      {
        success: true,
        product: {
          ...result,
          _id: result._id.toString(),
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error updating product:', error);
    return Response.json({ error: 'Failed to update product', details: String(error) }, { status: 500 });
  }
}

// DELETE - Delete product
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
    const result = await db.collection('products').deleteOne({
      _id: new ObjectId(id),
    });

    if (result.deletedCount === 0) {
      return Response.json({ error: 'Product not found' }, { status: 404 });
    }

    return Response.json(
      { success: true, message: 'Product deleted' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error deleting product:', error);
    return Response.json({ error: 'Failed to delete product' }, { status: 500 });
  }
}
