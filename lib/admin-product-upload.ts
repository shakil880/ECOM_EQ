import path from 'path';
import { mkdir, writeFile } from 'fs/promises';
import { randomUUID } from 'crypto';

type ProductRequestData = Record<string, unknown>;

export async function parseAdminProductRequest(request: Request): Promise<{
  data: ProductRequestData;
  imageFile: File | null;
}> {
  const contentType = request.headers.get('content-type') || '';

  if (contentType.includes('multipart/form-data')) {
    const formData = await request.formData();
    const productValue = formData.get('product');

    if (typeof productValue !== 'string' || !productValue.trim()) {
      throw new Error('Invalid product payload');
    }

    const parsedData = JSON.parse(productValue) as ProductRequestData;
    const imageValue = formData.get('imageFile');
    const imageFile = imageValue && typeof imageValue !== 'string' && imageValue.size > 0 ? imageValue : null;

    return {
      data: parsedData,
      imageFile,
    };
  }

  const data = (await request.json()) as ProductRequestData;

  return {
    data,
    imageFile: null,
  };
}

export async function saveProductImage(file: File): Promise<string> {
  const uploadDirectory = path.join(process.cwd(), 'public', 'uploads', 'products');
  await mkdir(uploadDirectory, { recursive: true });

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-');
  const fileName = `${Date.now()}-${randomUUID()}-${safeName || 'product-image'}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  await writeFile(path.join(uploadDirectory, fileName), buffer);

  return `/uploads/products/${fileName}`;
}