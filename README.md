# Universal Business Control System

A comprehensive ERP-lite web application built with Next.js 15, TypeScript, and PostgreSQL. This system provides modules for production, sales, inventory, financial management, and reporting.

## Features

### Core Modules
- **User Management & RBAC**: Role-based access control with admin, manager, cashier, storekeeper, and viewer roles
- **Business Partners**: Customer and supplier management
- **Product & Inventory**: Product catalog with SKU management and multi-warehouse stock tracking
- **Sales Management**: Sales orders with posting functionality and COGS calculation
- **Purchase Management**: Purchase orders with automatic stock updates and average cost calculation
- **Payment Management**: Incoming and outgoing payments with multiple payment methods
- **Expense Tracking**: Categorized expense management
- **Production Management**: BOM-based production orders with component consumption
- **Audit Logging**: Comprehensive audit trail for all operations
- **Reports & Analytics**: Dashboard with key metrics and business intelligence

### Technical Features
- **Modern Stack**: Next.js 15 with App Router, TypeScript, Tailwind CSS
- **Database**: PostgreSQL with Prisma ORM and Row-Level Security (RLS)
- **Authentication**: Auth.js with Supabase integration
- **UI Components**: Radix UI with shadcn/ui design system
- **Form Handling**: React Hook Form with Zod validation
- **Charts**: Recharts for data visualization
- **API Design**: RESTful API with proper error handling and validation

## Prerequisites

- Node.js 18+ 
- PostgreSQL 13+
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd universal-business-control
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.sample .env
   ```
   
   Update the `.env` file with your configuration:
   ```env
   # Database
   DATABASE_URL="postgresql://username:password@localhost:5432/universal_business_control"
   
   # Supabase (for authentication)
   SUPABASE_URL="your_supabase_url"
   SUPABASE_ANON_KEY="your_supabase_anon_key"
   SUPABASE_SERVICE_ROLE_KEY="your_supabase_service_role_key"
   
   # Auth
   AUTH_SECRET="your_auth_secret_key_here"
   NEXTAUTH_URL="http://localhost:3000"
   
   # App
   NODE_ENV="development"
   ```

4. **Set up the database**
   ```bash
   # Generate Prisma client
   npm run db:generate
   
   # Push schema to database
   npm run db:push
   
   # Seed the database with sample data
   npm run db:seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Database Schema

The system uses a comprehensive database schema with the following main entities:

- **Users & Roles**: `app_users`, `app_roles`, `app_user_roles`
- **Business Partners**: `customers`, `suppliers`
- **Products & Inventory**: `products`, `warehouses`, `stock_lots`
- **Transactions**: `purchases`, `purchase_items`, `sales`, `sale_items`
- **Financial**: `payments`, `expenses`
- **Production**: `boms`, `bom_items`, `production_orders`, `production_order_items`
- **Audit**: `audit_logs`

## API Endpoints

### Authentication
- `GET /api/auth/me` - Get current user information

### Products
- `GET /api/products` - List products with pagination and search
- `POST /api/products` - Create new product
- `GET /api/products/[id]` - Get product details
- `PATCH /api/products/[id]` - Update product
- `DELETE /api/products/[id]` - Delete product

### Customers
- `GET /api/customers` - List customers
- `POST /api/customers` - Create new customer

### Suppliers
- `GET /api/suppliers` - List suppliers
- `POST /api/suppliers` - Create new supplier

### Warehouses
- `GET /api/warehouses` - List warehouses
- `POST /api/warehouses` - Create new warehouse

### Sales
- `GET /api/sales` - List sales with filtering
- `POST /api/sales` - Create new sale
- `POST /api/sales/[id]/post` - Post sale (update stock and calculate COGS)

### Purchases
- `GET /api/purchases` - List purchases with filtering
- `POST /api/purchases` - Create new purchase
- `POST /api/purchases/[id]/post` - Post purchase (update stock and average cost)

### Reports
- `GET /api/reports/overview` - Get dashboard metrics and analytics

## Business Logic

### Cost Calculation
- **Average Cost Method**: When posting purchases, the system calculates weighted average cost
- **COGS Calculation**: Sales use the current average cost at the time of posting
- **Production Cost**: BOM-based production calculates cost from component consumption

### Stock Management
- **Multi-warehouse Support**: Products can be tracked across multiple warehouses
- **Automatic Updates**: Stock levels are automatically updated when posting transactions
- **Stock Validation**: Sales are validated against available stock before posting

### Audit Trail
- All CRUD operations are logged with user, timestamp, and payload information
- Critical operations like posting transactions are specifically tracked

## Role-Based Access Control

- **Admin**: Full system access
- **Manager**: Operations and reports access
- **Cashier**: Sales and payment management
- **Storekeeper**: Purchase and production management
- **Viewer**: Read-only access

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema changes to database
- `npm run db:migrate` - Run database migrations
- `npm run db:seed` - Seed database with sample data
- `npm run db:studio` - Open Prisma Studio

### Database Management

The system uses Prisma for database management. Key commands:

```bash
# Generate Prisma client after schema changes
npm run db:generate

# Push schema changes to database (for development)
npm run db:push

# Create and run migrations (for production)
npm run db:migrate

# Seed database with sample data
npm run db:seed

# Open Prisma Studio for database inspection
npm run db:studio
```

## Sample Data

The seed script creates:
- 1 admin user with full access
- 5 sample customers
- 3 sample suppliers
- 2 warehouses
- 10 sample products (including "QUMAT Kombi Mix")
- Sample transactions (purchases, sales, payments, expenses)
- Stock levels for all products

## Production Deployment

1. **Set up production database**
   - Configure PostgreSQL with proper security
   - Set up connection pooling if needed

2. **Configure environment variables**
   - Update all environment variables for production
   - Set secure AUTH_SECRET
   - Configure proper NEXTAUTH_URL

3. **Run migrations**
   ```bash
   npm run db:migrate
   ```

4. **Build and deploy**
   ```bash
   npm run build
   npm run start
   ```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.