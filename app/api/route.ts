export async function GET() {
  return Response.json(
    {
      message: 'Welcome to EquipHub API',
      version: '1.0.0',
      documentation: 'See /api/docs for full documentation',
      endpoints: {
        products: {
          description: 'Product management endpoints',
          endpoints: [
            {
              method: 'GET',
              path: '/api/products',
              description: 'Get all products',
              example: 'curl http://localhost:3000/api/products',
            },
            {
              method: 'GET',
              path: '/api/products/[id]',
              description: 'Get product by ID',
              example: 'curl http://localhost:3000/api/products/1',
            },
          ],
        },
        admin: {
          description: 'Admin dashboard and product management',
          endpoints: [
            {
              method: 'POST',
              path: '/api/admin/auth/login',
              description: 'Admin login',
              body: { username: 'admin', password: 'admin123' },
              example: 'curl -X POST http://localhost:3000/api/admin/auth/login -d \'{"username":"admin","password":"admin123"}\'',
            },
            {
              method: 'GET',
              path: '/api/admin/products',
              description: 'Get all products (admin)',
              headers: { 'X-Admin-Token': 'token' },
            },
            {
              method: 'POST',
              path: '/api/admin/products',
              description: 'Create product (admin)',
              headers: { 'X-Admin-Token': 'token' },
            },
            {
              method: 'PUT',
              path: '/api/admin/products/[id]',
              description: 'Update product (admin)',
              headers: { 'X-Admin-Token': 'token' },
            },
            {
              method: 'DELETE',
              path: '/api/admin/products/[id]',
              description: 'Delete product (admin)',
              headers: { 'X-Admin-Token': 'token' },
            },
          ],
        },
      },
      adminDashboard: {
        url: 'http://localhost:3000/admin/login',
        credentials: {
          username: 'admin',
          password: 'admin123',
        },
        description: 'Access the admin dashboard to manage products',
      },
    },
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );
}
