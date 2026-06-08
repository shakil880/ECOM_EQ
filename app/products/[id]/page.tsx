import { ProductDetail } from '@/components/ProductDetail';
import { connectDB } from '@/lib/mongodb';
import { Product } from '@/types';
import { ObjectId } from 'mongodb';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface ProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

async function fetchProduct(id: string): Promise<Product | null> {
  try {
    const db = await connectDB();

    if (!ObjectId.isValid(id)) {
      return null;
    }

    const product = await db.collection('products').findOne({
      _id: new ObjectId(id),
    });

    if (!product) {
      return null;
    }

    return {
      ...product,
      _id: product._id.toString(),
    } as Product;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

export async function generateMetadata(
  { params }: ProductPageProps
): Promise<Metadata> {
  const { id } = await params;
  const product = await fetchProduct(id);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  return {
    title: `${product.name} - EquipHub`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await fetchProduct(id);

  if (!product) {
    notFound();
  }

  return <ProductDetail product={product} />;
}
