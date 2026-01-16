# E-Commerce Platform API Documentation

## Base URL
```
http://localhost:3000/api
```

## Authentication
All endpoints require authentication via JWT token in Authorization header.

```
Authorization: Bearer <token>
```

---

## Endpoints Overview

### 1. Authentication Endpoints

#### POST /auth/login
Login user with email and password.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user-1",
      "email": "user@example.com",
      "name": "John Doe",
      "role": "user"
    },
    "token": "jwt_token_here"
  }
}
```

---

#### POST /auth/signup
Register a new user account.

**Request:**
```json
{
  "email": "newuser@example.com",
  "name": "New User",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user-2",
      "email": "newuser@example.com",
      "name": "New User",
      "role": "user"
    },
    "token": "jwt_token_here"
  }
}
```

---

### 2. Product Endpoints

#### GET /products
Fetch all products with optional filters.

**Query Parameters:**
- `page`: number (default: 1)
- `limit`: number (default: 20)
- `category`: string (optional)
- `search`: string (optional)
- `priceMin`: number (optional)
- `priceMax`: number (optional)
- `rating`: number (optional, min rating)
- `sortBy`: string (relevance | price-low | price-high | rating | newest)

**Response (200):**
```json
{
  "success": true,
  "data": {
    "products": [
      {
        "id": "prod-1",
        "name": "Product Name",
        "price": 999,
        "originalPrice": 1299,
        "image": "/images/product.jpg",
        "images": ["/images/product-1.jpg", "/images/product-2.jpg"],
        "category": "Electronics",
        "rating": 4.5,
        "reviews": 150,
        "stock": 45,
        "seller": {
          "id": "seller-1",
          "name": "Seller Name",
          "rating": 4.8
        }
      }
    ],
    "pagination": {
      "total": 500,
      "page": 1,
      "limit": 20,
      "pages": 25
    }
  }
}
```

---

#### GET /products/:id
Fetch single product details.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "prod-1",
    "name": "Product Name",
    "description": "Detailed product description...",
    "price": 999,
    "originalPrice": 1299,
    "image": "/images/product.jpg",
    "images": ["/images/product-1.jpg", "/images/product-2.jpg"],
    "category": "Electronics",
    "rating": 4.5,
    "reviews": 150,
    "stock": 45,
    "specifications": {
      "Color": "Black",
      "Storage": "256GB",
      "Battery": "4000mAh"
    },
    "seller": {
      "id": "seller-1",
      "name": "Seller Name",
      "rating": 4.8
    }
  }
}
```

---

### 3. Cart Endpoints

#### GET /cart
Fetch current user's cart.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "productId": "prod-1",
        "quantity": 2,
        "price": 999
      }
    ],
    "subtotal": 1998,
    "tax": 360,
    "total": 2358
  }
}
```

---

#### POST /cart/add
Add product to cart.

**Request:**
```json
{
  "productId": "prod-1",
  "quantity": 1
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "items": [...],
    "subtotal": 999,
    "tax": 180,
    "total": 1179
  }
}
```

---

#### PUT /cart/update
Update product quantity in cart.

**Request:**
```json
{
  "productId": "prod-1",
  "quantity": 3
}
```

**Response (200):**
```json
{
  "success": true,
  "data": { /* updated cart */ }
}
```

---

#### DELETE /cart/items/:productId
Remove product from cart.

**Response (200):**
```json
{
  "success": true,
  "data": { /* updated cart */ }
}
```

---

#### DELETE /cart
Clear entire cart.

**Response (200):**
```json
{
  "success": true,
  "message": "Cart cleared"
}
```

---

### 4. Order Endpoints

#### POST /orders
Create a new order.

**Request:**
```json
{
  "shippingAddress": {
    "fullName": "John Doe",
    "phone": "+91-9999999999",
    "street": "123 Main St",
    "city": "Mumbai",
    "state": "Maharashtra",
    "postalCode": "400001",
    "country": "India"
  },
  "paymentMethod": "credit_card"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "order-123",
    "userId": "user-1",
    "items": [...],
    "status": "pending",
    "shippingAddress": {...},
    "subtotal": 1998,
    "tax": 360,
    "shipping": 50,
    "total": 2408,
    "paymentMethod": "credit_card",
    "createdAt": "2025-01-16T10:00:00Z",
    "estimatedDelivery": "2025-01-21T10:00:00Z"
  }
}
```

---

#### GET /orders
Fetch user's orders.

**Query Parameters:**
- `page`: number (default: 1)
- `limit`: number (default: 10)
- `status`: string (optional)

**Response (200):**
```json
{
  "success": true,
  "data": {
    "orders": [...],
    "pagination": {
      "total": 5,
      "page": 1,
      "limit": 10,
      "pages": 1
    }
  }
}
```

---

#### GET /orders/:id
Fetch order details.

**Response (200):**
```json
{
  "success": true,
  "data": { /* order object */ }
}
```

---

#### PUT /orders/:id/cancel
Cancel an order.

**Response (200):**
```json
{
  "success": true,
  "message": "Order cancelled successfully"
}
```

---

### 5. Wishlist Endpoints

#### GET /wishlist
Fetch user's wishlist.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "productId": "prod-1",
        "addedAt": "2025-01-16T10:00:00Z"
      }
    ]
  }
}
```

---

#### POST /wishlist/add
Add product to wishlist.

**Request:**
```json
{
  "productId": "prod-1"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": { /* updated wishlist */ }
}
```

---

#### DELETE /wishlist/items/:productId
Remove product from wishlist.

**Response (200):**
```json
{
  "success": true,
  "data": { /* updated wishlist */ }
}
```

---

### 6. User Endpoints

#### GET /user/profile
Fetch current user profile.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "user-1",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "user"
  }
}
```

---

#### PUT /user/profile
Update user profile.

**Request:**
```json
{
  "name": "Updated Name",
  "phone": "+91-9999999999"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": { /* updated user object */ }
}
```

---

#### POST /user/addresses
Add shipping address.

**Request:**
```json
{
  "fullName": "John Doe",
  "phone": "+91-9999999999",
  "street": "123 Main St",
  "city": "Mumbai",
  "state": "Maharashtra",
  "postalCode": "400001",
  "country": "India",
  "isDefault": true
}
```

**Response (201):**
```json
{
  "success": true,
  "data": { /* address object */ }
}
```

---

### 7. Admin Endpoints (Admin Role Only)

#### GET /admin/dashboard
Fetch admin dashboard stats.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "totalUsers": 1500,
    "totalOrders": 3200,
    "totalRevenue": 1250000,
    "totalProducts": 500,
    "recentOrders": [...],
    "topProducts": [...]
  }
}
```

---

#### GET /admin/users
Fetch all users (paginated).

**Query Parameters:**
- `page`: number
- `limit`: number
- `search`: string

**Response (200):**
```json
{
  "success": true,
  "data": {
    "users": [...],
    "pagination": { /* pagination info */ }
  }
}
```

---

#### PUT /admin/users/:id
Update user status or role.

**Request:**
```json
{
  "role": "admin"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": { /* updated user */ }
}
```

---

#### GET /admin/orders
Fetch all orders for admin.

**Response (200):**
```json
{
  "success": true,
  "data": { /* orders list */ }
}
```

---

#### PUT /admin/orders/:id/status
Update order status.

**Request:**
```json
{
  "status": "shipped"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Order status updated"
}
```

---

### 8. Store Owner Endpoints (Store Owner Role Only)

#### GET /seller/dashboard
Fetch seller dashboard stats.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "totalProducts": 150,
    "totalSales": 500000,
    "totalOrders": 1200,
    "averageRating": 4.7,
    "recentOrders": [...]
  }
}
```

---

#### POST /seller/products
Create new product (seller only).

**Request:**
```json
{
  "name": "New Product",
  "description": "Product description",
  "price": 999,
  "originalPrice": 1299,
  "category": "Electronics",
  "stock": 100,
  "images": ["/image-1.jpg", "/image-2.jpg"]
}
```

**Response (201):**
```json
{
  "success": true,
  "data": { /* created product */ }
}
```

---

#### GET /seller/products
Fetch seller's products.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "products": [...]
  }
}
```

---

#### PUT /seller/products/:id
Update product details.

**Response (200):**
```json
{
  "success": true,
  "data": { /* updated product */ }
}
```

---

#### GET /seller/orders
Fetch seller's order fulfillment.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "orders": [...]
  }
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "error": "Invalid request parameters"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "error": "Authentication required"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "error": "Access denied - insufficient permissions"
}
```

### 404 Not Found
```json
{
  "success": false,
  "error": "Resource not found"
}
```

### 500 Server Error
```json
{
  "success": false,
  "error": "Internal server error"
}
```

---

## Role-Based Access Control

### User Role Permissions
- View products
- Search and filter products
- Add/remove items from cart
- Place orders
- View own orders
- Manage wishlist
- View profile

### Admin Role Permissions
- All User permissions
- View all users
- View all orders
- Update order status
- Manage categories
- View platform statistics
- Manage products
- Delete users/products

### Store Owner Role Permissions
- All User permissions
- Create/update/delete own products
- View own sales
- Manage own inventory
- View fulfillment orders
- Analytics for own products

---

## Pagination

All list endpoints support pagination with the following parameters:

- `page`: Current page number (default: 1)
- `limit`: Items per page (default: 20, max: 100)

Response includes pagination metadata:
```json
{
  "pagination": {
    "total": 500,
    "page": 1,
    "limit": 20,
    "pages": 25
  }
}
```

---

## Sorting

Supported sort options:
- `relevance`: Default, by search relevance
- `price-low`: Price ascending
- `price-high`: Price descending
- `rating`: By average rating
- `newest`: By creation date

---

## Date Format

All dates are returned in ISO 8601 format:
```
2025-01-16T10:30:45Z
```

---

## Rate Limiting

API implements rate limiting:
- 100 requests per minute for authenticated users
- 10 requests per minute for unauthenticated requests
- Returns 429 Too Many Requests when exceeded

---

## Versioning

Current API Version: v1

Headers:
```
X-API-Version: v1
