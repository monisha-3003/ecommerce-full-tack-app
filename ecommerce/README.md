# ShopSphere E-Commerce Web Application

ShopSphere is a complete beginner-friendly e-commerce project built with React.js, Vite, Tailwind CSS, Node.js, Express.js, MySQL, Axios, React Router DOM, bcryptjs, JWT authentication, and Multer image uploads.

## Latest Fixes Included

- Profile page has an edit option.
- Profile and checkout phone number fields accept only 10 digits.
- Prices display in Indian rupees.
- SQL seed now includes 24 sample products.
- Admin portal page is available at `/admin/login`.

## Features

- Register and login with JWT authentication
- Password hashing with bcryptjs
- User roles: `admin` and `user`
- Editable user profile with phone and address fields
- Product listing, search, category filters, and product details
- Cart add, remove, and quantity update
- Checkout and order history
- Admin dashboard
- Admin product create, edit, delete, and image upload
- Admin user/order visibility and order status updates
- Responsive Tailwind CSS interface
- Toast notifications, loading states, and form validation

## Demo Accounts

After importing `backend/database/ecommerce.sql`, use:

- Admin Portal: `http://localhost:5173/admin/login`
- Admin Email: `admin@example.com`
- Admin Password: `password`
- User Email: `user@example.com`
- User Password: `password`

## Folder Structure

```text
ecommerce/
+-- frontend/
+-- backend/
    +-- config/
    +-- controllers/
    +-- routes/
    +-- models/
    +-- middleware/
    +-- uploads/
    +-- database/
    |   +-- ecommerce.sql
    +-- server.js
```

## Database Setup

1. Open MySQL or phpMyAdmin.
2. Import `backend/database/ecommerce.sql`.
3. Confirm the database name is `ecommerce_db`.

## Backend Installation

```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

Update `.env` if your MySQL username or password is different.

## Frontend Installation

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

Open `http://localhost:5173` in your browser.

## API Routes

### Authentication

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile`
- `PUT /api/auth/profile`

### Products

- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products` admin only
- `PUT /api/products/:id` admin only
- `DELETE /api/products/:id` admin only

### Cart

- `GET /api/cart`
- `POST /api/cart`
- `PUT /api/cart/:id`
- `DELETE /api/cart/:id`

### Orders

- `POST /api/orders`
- `GET /api/orders`
- `PUT /api/orders/:id` admin only

## Image Uploads

Admin product forms accept either an image URL or a local uploaded image. Uploaded images are stored in `backend/uploads` and served by Express at `/uploads`.

## Notes

- Run the backend on `http://localhost:5000`.
- Run the frontend on `http://localhost:5173`.
- The frontend `.env` points to the backend API with `VITE_API_URL`.
- The project uses simulated checkout so it can run locally without a payment provider.
