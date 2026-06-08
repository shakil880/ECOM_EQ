# EquipHub - E-Commerce Platform

A modern, responsive e-commerce website built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS**. Featuring a clean architecture prepared for **MongoDB** integration.

## 🌟 Features

### Current Features
- ✅ **Responsive Design** - Mobile-first approach with Tailwind CSS
- ✅ **Product Catalog** - Browse products by categories with filtering and sorting
- ✅ **Product Details** - Detailed product pages with images and ratings
- ✅ **Shopping Cart** - Add/remove items, manage quantities, persistent storage with localStorage
- ✅ **Search Functionality** - Search products by name, description, category, or tags
- ✅ **Modern UI Components** - Professional components using lucide-react icons
- ✅ **Cart Context** - State management for shopping cart with React Context API
- ✅ **SEO Optimized** - Meta tags and structured data
- ✅ **Admin Dashboard** - Complete product management system with authentication
- ✅ **API Documentation** - Organized API endpoints with examples

### Ready for Integration
- 🔄 **MongoDB Integration** - Ready for RESTful API connection
- 🔄 **Authentication** - Structure prepared for user authentication
- 🔄 **Order Management** - Order processing and tracking
- 🔄 **Payment Integration** - Checkout flow prepared

## 🏗️ Project Structure

```
ecom_eq/
├── app/
│   ├── api/
│   │   ├── route.ts                 # API documentation root
│   │   ├── admin/
│   │   │   ├── auth/
│   │   │   │   └── login/
│   │   │   │       └── route.ts     # Admin login endpoint
│   │   │   └── products/
│   │   │       ├── route.ts         # Product CRUD endpoints
│   │   │       └── [id]/
│   │   │           └── route.ts     # Single product endpoints
│   ├── admin/
│   │   ├── layout.tsx               # Admin layout wrapper
│   │   ├── login/
│   │   │   └── page.tsx             # Admin login page
│   │   ├── dashboard/
│   │   │   └── page.tsx             # Admin dashboard
│   │   └── products/
│   │       ├── page.tsx             # Products management
│   │       ├── add/
│   │       │   └── page.tsx         # Add product page
│   │       └── [id]/
│   │           └── edit/
│   │               └── page.tsx     # Edit product page
│   ├── cart/
│   │   └── page.tsx                 # Shopping cart page
│   ├── products/
│   │   ├── page.tsx                 # Products listing page
│   │   └── [id]/
│   │       └── page.tsx             # Product detail page
│   ├── search/
│   │   └── page.tsx                 # Search results page
│   ├── layout.tsx                   # Root layout with providers
│   ├── page.tsx                     # Home page
│   └── globals.css                  # Global styles
│
├── components/
│   ├── Header.tsx                   # Navigation header
│   ├── Footer.tsx                   # Footer
│   ├── ProductCard.tsx              # Product card component
│   ├── ProductGrid.tsx              # Product grid layout
│   ├── ProductDetail.tsx            # Product detail view
│   ├── CategoryFilter.tsx           # Category filter sidebar
│   ├── ProductForm.tsx              # Reusable product form
│   ├── AdminLayout.tsx              # Admin page layout
│   ├── CategoryShowcase.tsx         # Category showcase section
│   ├── ImageWithFallback.tsx        # Image with error handling
│   └── UI.tsx                       # Utility components
│
├── context/
│   ├── CartContext.tsx              # Shopping cart context & hooks
│   └── AdminContext.tsx             # Admin authentication context
│
├── data/
│   └── products.ts                  # Dummy product data (will be replaced with API)
│
├── lib/
│   ├── mongodb.ts                   # MongoDB connection utility
│   ├── api-utils.ts                 # API response handlers
│   ├── validation.ts                # Data validation utilities
│   ├── auth.ts                      # Admin authentication utilities
│
├── types/
│   └── index.ts                     # TypeScript interfaces
│
├── public/                          # Static assets
│
├── ADMIN_GUIDE.md                   # Admin panel documentation
├── .env.example                     # Environment variables example
├── package.json                     # Dependencies
├── tsconfig.json                    # TypeScript config
├── next.config.ts                   # Next.js config
├── tailwind.config.ts               # Tailwind CSS config
└── postcss.config.mjs               # PostCSS config
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Navigate to project directory**
   ```bash
   cd ecom_eq
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Update `.env.local` with your MongoDB connection string and configuration.

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Open browser**
   Navigate to `http://localhost:3000`

## � Admin Dashboard

### Access Admin Panel
- **URL**: `http://localhost:3000/admin/login`
- **Credentials**: Configure `ADMIN_USERNAME` and `ADMIN_PASSWORD` in your `.env.local` file (see `.env.example`).

### Admin Features
- ✅ **Dashboard** - Overview of products, inventory, and categories
- ✅ **Product Management** - Add, edit, and delete products
- ✅ **Product Forms** - Comprehensive form with validation
- ✅ **Inventory Tracking** - In-stock status management
- ✅ **API Authentication** - Secure admin token-based access

### Admin Pages
1. **Login** (`/admin/login`) - Secure admin authentication
2. **Dashboard** (`/admin/dashboard`) - Statistics and quick actions
3. **Products** (`/admin/products`) - Product list with edit/delete options
4. **Add Product** (`/admin/products/add`) - Create new products
5. **Edit Product** (`/admin/products/[id]/edit`) - Modify existing products

### API Documentation
Access API documentation at `http://localhost:3000/api` to see:
- All available endpoints
- Request/response formats
- Admin authentication details
- Example curl commands

### Admin API Endpoints
```
POST   /api/admin/auth/login                 - Admin login
GET    /api/admin/products                   - Get all products
POST   /api/admin/products                   - Create product
PUT    /api/admin/products/[id]              - Update product
DELETE /api/admin/products/[id]              - Delete product
```

**Note**: All admin endpoints require the `X-Admin-Token` header (except login).

## �📦 Dependencies

- **Next.js 16.2.4** - React framework with App Router
- **React 19.2.4** - UI library
- **TypeScript 5** - Type safety
- **Tailwind CSS 4** - Styling
- **MongoDB 7.2** - Database (for API integration)
- **Lucide React** - Icon library

## 💾 Data Management

### Current State
- **Dummy Data**: All products are stored in `data/products.ts`
- **Client-Side Storage**: Shopping cart uses `localStorage`
- **In-Memory Operations**: Products, filtering, and searching

### MongoDB Integration (Next Steps)

1. **Create `.env.local`** with MongoDB URI:
   ```env
   MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/equiphub
   ```

2. **Implement API Routes** in `app/api/`:
   - `GET /api/products` - Get all products
   - `GET /api/products/[id]` - Get product details
   - `POST /api/products` - Create product (admin)
   - `PUT /api/products/[id]` - Update product
   - `DELETE /api/products/[id]` - Delete product

3. **Connect Frontend to API**:
   Replace the data fetching in components with API calls:
   ```typescript
   const response = await fetch('/api/products');
   const products = await response.json();
   ```

4. **Use Template Utilities**:
   - `lib/mongodb.ts` - Database connection
   - `lib/api-utils.ts` - Response formatting
   - `lib/validation.ts` - Data validation
   - (No example template file included)

## 🎨 Design Highlights

- **Color Scheme**: Professional blue (#0066CC) with gray backgrounds
- **Typography**: Clean sans-serif fonts (Geist)
- **Spacing**: Consistent padding and margins using Tailwind scale
- **Responsive**: Fully responsive from mobile (375px) to desktop (1920px)
- **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation

## 🛒 Shopping Cart Features

- **Add to Cart** - Single click with quantity
- **Update Quantities** - Increment/decrement with input
- **Remove Items** - Remove from cart with one click
- **Persistent Storage** - Cart survives page refresh using localStorage
- **Order Summary** - Subtotal, shipping, tax, and total calculations
- **Free Shipping** - Automatic on orders over $100

## 🔍 Product Features

- **Filtering** - Filter by category
- **Sorting** - Sort by newest, price, or rating
- **Search** - Full-text search across products
- **Ratings** - Display product ratings and review counts
- **Stock Status** - Show in-stock or out-of-stock status
- **Discounts** - Display original and sale prices with discount percentage

## 📱 Pages

### Home Page (`/`)
- Hero section with call-to-action
- Featured products showcase
- Benefits section
- Newsletter signup

### Products Page (`/products`)
- Product grid with filtering
- Category sidebar filter
- Sort options
- Search integration

### Product Detail (`/products/[id]`)
- Product images with gallery
- Full description
- Ratings and reviews count
- Quantity selector
- Add to cart functionality
- Feature highlights

### Shopping Cart (`/cart`)
- Cart items list
- Quantity management
- Remove items
- Order summary
- Checkout button
- Shipping cost calculation

### Search Results (`/search?q=query`)
- Search results display
- Filter matching products
- Navigation back to products

## 🔐 Security Considerations

- Input validation utilities provided in `lib/validation.ts`
- Environment variables for sensitive data
- Prepared for JWT authentication
- CORS-ready API structure

## 📈 Performance Optimizations

- Next.js Image Optimization
- Server-side rendering where beneficial
- Client-side context for state management
- Efficient re-renders with React hooks
- Lazy loading images

## 🎓 Learning Resources

This project demonstrates:
- Next.js 16 App Router
- React Context API for state management
- TypeScript best practices
- Tailwind CSS responsive design
- Component composition
- Custom hooks (`useCart`)
- API route structure (examples provided)

## 🔄 Next Steps for Development

1. **Set up MongoDB** - Create database and collections
2. **Implement API Routes** - Refer to `lib/api-utils.ts` and the existing API routes for patterns
3. **Connect Frontend** - Replace dummy data with API calls
4. **Add Authentication** - User login and profile
5. **Implement Checkout** - Payment integration
6. **Add Admin Panel** - Product management
7. **Deployment** - Deploy to Vercel or similar

## 📝 Environment Variables

Create a `.env.local` file (use `.env.example` as template):

```env
# MongoDB Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/equiphub

# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000/api

# JWT Secret (for authentication)
JWT_SECRET=your_jwt_secret_key_here

# Environment
NODE_ENV=development
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Docker
See `Dockerfile` template in project (if included)

### Manual Deployment
1. Build: `npm run build`
2. Start: `npm start`

## 📄 License

This project is open source and available for portfolio use.

## 👨‍💻 Author

A S M Ehesanul Habib Quraishi

---

**Note**: This is a template/starter project. All product data is currently dummy data. Implement the MongoDB integration for production use.
# ecom_eq
# ecom_eq
