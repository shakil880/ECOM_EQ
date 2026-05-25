# Admin Dashboard Documentation

## Overview
The admin dashboard allows you to manage products, including adding, editing, and deleting items from your ecommerce store.

## Features

### 1. Admin Authentication
- Simple login system with username/password
- Session management with localStorage
- Admin context for state management

**Credentials:**
- Configure `ADMIN_USERNAME` and `ADMIN_PASSWORD` in your `.env.local` file. Do not commit secrets to the repository.

### 2. Admin Pages

#### Dashboard (`/admin/dashboard`)
- Overview of store statistics
- Total products count
- In-stock items count
- Total categories
- Quick actions to add products or view all products

#### Products List (`/admin/products`)
- View all products in a table format
- Product information: name, category, price, stock status, rating
- Edit button to modify products
- Delete button to remove products
- Add new product button

#### Add Product (`/admin/products/add`)
- Form to add new products
- Fields:
  - Product Name (required)
  - Category (Electronics, Accessories, Office)
  - Price (required)
  - Original Price (optional, for discounts)
  - Rating (1-5)
  - Image URL
  - Description (required)
  - In Stock checkbox
- Validation and error handling

#### Edit Product (`/admin/products/[id]/edit`)
- Pre-populated form with existing product data
- Update any product information
- Same validation as add form

### 3. API Routes

#### Authentication
**POST `/api/admin/auth/login`**
- Validates admin credentials
- Returns authentication token
- Request body:
  ```json
  {
    "username": "admin",
    "password": "admin123"
  }
  ```

#### Products CRUD
**GET `/api/admin/products`**
- Fetch all products
- Returns array of products

**POST `/api/admin/products`**
- Create new product
- Requires admin token in header: `X-Admin-Token`
- Request body: Product data

**GET `/api/admin/products/[id]`**
- Fetch single product by ID

**PUT `/api/admin/products/[id]`**
- Update existing product
- Requires admin token
- Request body: Updated product data

**DELETE `/api/admin/products/[id]`**
- Delete product
- Requires admin token

## Current Implementation

### Storage
- **Demo Mode**: Products stored in memory (resets on server restart)
- **Production Ready**: Replace in-memory storage with MongoDB integration

### Authentication
- **Demo Mode**: Simple username/password validation
- **Production Ready**: Replace with NextAuth.js or similar authentication library

## MongoDB Integration (When Ready)

To integrate with MongoDB:

1. **Update `.env.local`:**
```
MONGODB_URI=your_mongodb_connection_string
```

2. **Create models in `lib/models/Product.ts`:**
```typescript
import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  originalPrice: Number,
  image: String,
  category: String,
  rating: Number,
  reviews: Number,
  inStock: Boolean,
  sku: String,
  tags: [String],
});

export const Product = mongoose.model('Product', productSchema);
```

3. **Update API routes to use MongoDB:**
```typescript
import { Product } from '@/lib/models/Product';
import { connectDB } from '@/lib/mongodb';

export async function GET() {
  await connectDB();
  const products = await Product.find({});
  return Response.json({ products });
}
```

## Security Considerations

### Current Demo Implementation
- ⚠️ Password is hardcoded (NOT for production)
- ⚠️ Token validation is basic
- ⚠️ Data stored in memory (loss on restart)

### For Production
1. Use environment variables for credentials
2. Implement JWT or session-based authentication
3. Hash passwords with bcrypt
4. Use HTTPS only
5. Implement rate limiting
6. Add CSRF protection
7. Implement proper authorization checks
8. Use database instead of in-memory storage
9. Add audit logging for all admin actions
10. Implement role-based access control (if needed)

## Testing the Admin Panel

1. Start the development server:
```bash
npm run dev
```

2. Navigate to `http://localhost:3000/admin/login`

3. Login:
  - Configure credentials via `.env.local` (see `.env.example`) and then visit `/admin/login` to sign in.

4. Try the following:
   - View dashboard statistics
   - Add a new product
   - Edit an existing product
   - Delete a product
   - View all products in the table

## File Structure

```
app/
├── admin/
│   ├── layout.tsx
│   ├── login/
│   │   └── page.tsx
│   ├── dashboard/
│   │   └── page.tsx
│   └── products/
│       ├── page.tsx
│       ├── add/
│       │   └── page.tsx
│       └── [id]/
│           └── edit/
│               └── page.tsx
├── api/
│   └── admin/
│       ├── auth/
│       │   └── login/
│       │       └── route.ts
│       └── products/
│           ├── route.ts
│           └── [id]/
│               └── route.ts
components/
├── AdminLayout.tsx
├── ProductForm.tsx
context/
├── AdminContext.tsx
lib/
├── auth.ts
```

## Next Steps

1. ✅ Basic admin authentication system
2. ✅ Product CRUD operations
3. ✅ Admin dashboard UI
4. 📋 MongoDB integration
5. 📋 NextAuth.js implementation
6. 📋 Admin user management
7. 📋 Order management
8. 📋 Analytics and reports
9. 📋 Image upload functionality
10. 📋 Bulk product operations
