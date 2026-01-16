# Flipkart Clone - E-Commerce Platform

A modern, full-featured e-commerce platform built with Next.js, React, and TypeScript. This project implements a Flipkart-like shopping experience with product browsing, cart management, order placement, and role-based dashboards for users, admins, and sellers.

## 🚀 Features

### Core E-Commerce Features
- **Product Listing & Search**: Browse products with advanced search and filtering
- **Category Navigation**: Easy navigation through product categories
- **Product Details**: Detailed product pages with image carousel, specs, and reviews
- **Shopping Cart**: Add/remove items, update quantities, persistent storage
- **Checkout**: Multi-step checkout with address and payment method selection
- **Order Management**: Order history, tracking, and status updates
- **Wishlist**: Save favorite products for later

### User Features
- User authentication (Login/Signup)
- Profile management
- Saved addresses
- Order history with status tracking
- Wishlist management

### Admin Features (Role-based access)
- Dashboard with KPIs and analytics
- User management
- Order management and fulfillment
- Product management
- Category management

### Seller/Store Owner Features
- Seller dashboard with sales analytics
- Product management
- Inventory management
- Order fulfillment tracking
- Store ratings and reviews

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 16 (App Router)
- **UI Library**: React 19.2
- **Styling**: Tailwind CSS v4
- **Components**: shadcn/ui
- **Icons**: Lucide React
- **Language**: TypeScript

### Data Management
- **State Management**: React Hooks (useState, useContext)
- **Data Fetching**: Client-side with mock data (ready for API integration)
- **Storage**: localStorage for cart persistence

### UI Components
- Custom components following Flipkart's design language
- Responsive design (mobile-first)
- Accessibility-friendly

## 📁 Project Structure

```
.
├── app/
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Homepage
│   ├── products/                  # Product listing
│   ├── product/[id]/              # Product detail
│   ├── cart/                      # Shopping cart
│   ├── checkout/                  # Checkout flow
│   ├── order/[id]/                # Order confirmation
│   ├── orders/                    # Order history
│   ├── wishlist/                  # Wishlist page
│   ├── profile/                   # User profile
│   ├── login/                     # Authentication
│   ├── admin/                     # Admin dashboard
│   ├── seller/                    # Seller dashboard
│   └── globals.css                # Global styles
│
├── components/
│   ├── header.tsx                 # Main navigation header
│   ├── footer.tsx                 # Footer component
│   ├── product-card.tsx           # Product card component
│   └── ui/                        # UI components (Button, Input, etc.)
│
├── hooks/
│   ├── useAuth.ts                 # Authentication hook
│   └── useCart.ts                 # Cart state management
│
├── lib/
│   ├── types.ts                   # TypeScript type definitions
│   ├── context.ts                 # Context and utility functions
│   ├── auth.ts                    # Role-based access control
│   ├── mock-data.ts               # Mock products and data
│   └── utils.ts                   # Utility functions
│
├── public/                        # Static assets
├── API_DOCUMENTATION.md           # API endpoints documentation
└── README.md                      # This file
```

## 🎨 Design System

### Color Scheme (Flipkart-inspired)
- **Primary**: #1f40af (Blue)
- **Secondary**: #ffc043 (Yellow)
- **Accent**: #ff9900 (Orange)
- **Success**: #388e3c (Green)
- **Destructive**: #d32f2f (Red)

### Typography
- **Font Family**: Geist (Sans), Geist Mono
- **Responsive**: Scales for mobile, tablet, and desktop
- **Semantic**: Proper heading hierarchy

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd flipkart-clone
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## 📖 Usage

### Browsing Products
1. Visit the homepage or click "Products" in navigation
2. Use the sidebar filters to narrow results by category, price, rating
3. Sort by relevance, price, rating, or newest
4. Click on a product to view details

### Shopping Cart
1. Click "Add to Cart" on product cards or detail pages
2. Adjust quantities in the cart page
3. Remove items as needed
4. Proceed to checkout

### Checkout
1. Enter shipping address
2. Select payment method
3. Review order summary
4. Place order
5. View order confirmation with estimated delivery

### User Roles

#### Regular User (Default)
- View products
- Manage cart and wishlist
- Place orders
- View order history

#### Admin
- Access admin dashboard at `/admin/dashboard`
- Manage users, orders, products, categories
- View analytics and reports
- Update order status

#### Store Owner/Seller
- Access seller dashboard at `/seller/dashboard`
- Create and manage products
- Manage inventory
- View order fulfillment
- Track sales and analytics

### Switching Roles (For Testing)
Currently, users are assigned a default role of "user". To test other roles, modify the `getCurrentUser()` function in `lib/context.ts` to return different roles.

## 🔄 Data Flow

### Cart Management
```
Product Card → Add to Cart → useCart Hook → localStorage → Cart Page
```

### Order Flow
```
Cart Page → Checkout → Address Entry → Payment → Order Confirmation
```

### Authentication
```
Login Page → useAuth Hook → User Context → Protected Pages
```

## 🔗 API Documentation

Complete API documentation is available in [API_DOCUMENTATION.md](./API_DOCUMENTATION.md). It includes:
- Authentication endpoints
- Product endpoints
- Cart endpoints
- Order endpoints
- Wishlist endpoints
- User endpoints
- Admin endpoints
- Seller endpoints

All endpoints follow RESTful conventions with proper status codes and error handling.

## 🔐 Role-Based Access Control

The application implements comprehensive RBAC:

```typescript
// Permission examples
hasPermission(user, "view:products")      // All roles
hasPermission(user, "place:order")        // User, Admin, Store Owner
hasPermission(user, "manage:users")       // Admin only
hasPermission(user, "create:product")     // Store Owner only
```

## 📱 Responsive Design

The application is fully responsive:
- **Mobile** (320px+): Single column, touch-friendly
- **Tablet** (768px+): Two columns, optimized layout
- **Desktop** (1024px+): Full multi-column layout

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliant
- Screen reader friendly

## 🚀 Performance

- Next.js optimization (image compression, code splitting)
- Lazy loading for product images
- Efficient state management
- CSS-in-JS for smaller bundle
- localStorage caching

## 🔄 Integration Points

Ready to integrate with:
- **Backend APIs**: Replace mock data in `lib/mock-data.ts`
- **Payment Gateway**: Stripe, PayPal, or other providers
- **Authentication**: Auth0, Supabase, or custom JWT
- **Database**: PostgreSQL, MongoDB, etc.
- **Email Service**: SendGrid, Mailgun for order notifications
- **Analytics**: Google Analytics, Mixpanel

## 📝 Mock Data

The application comes with comprehensive mock data:
- 100+ products across 6 categories
- Realistic pricing and ratings
- Multiple images per product
- Mock orders and user data

## 🐛 Known Limitations

1. **Authentication**: Currently uses mock authentication
2. **Payments**: Payment processing is simulated
3. **Backend**: All data is client-side (localStorage)
4. **Email**: No email notifications
5. **File Uploads**: Product images are from mock URLs

## 🗺️ Future Enhancements

- Real backend integration
- Real payment gateway
- Email notifications
- Product reviews and ratings system
- Recommendation engine
- Advanced search with Algolia/Elasticsearch
- Real-time notifications
- Mobile app version
- Social features

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

Built as an e-commerce platform assignment/demonstration.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 📞 Support

For support or questions, please create an issue in the repository.

---

**Note**: This is a frontend implementation. For production use, integrate with a proper backend API and payment processing system.
