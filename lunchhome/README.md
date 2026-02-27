# LunchHome - Full Stack Lunch Box Ordering Platform

LunchHome is a role-based lunch ordering platform with **User**, **Vendor**, and **Admin** workflows.

## 1) Folder Structure

```text
lunchhome/
├── backend/
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── app.js
│       ├── server.js
│       ├── config/db.js
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── seed/sampleData.js
│       └── utils/generateToken.js
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── api/client.js
        ├── components/
        ├── context/AuthContext.jsx
        ├── pages/
        └── styles/app.css
```

## 2) Backend Highlights

- Node + Express REST API
- MongoDB + Mongoose models (`User`, `Menu`, `Order`, `Review`)
- JWT authentication
- Role-based access control for user/vendor/admin
- Input validation using `express-validator`
- Centralized error handling middleware

## 3) Frontend Highlights

- React + Vite
- Responsive UI for menu browsing and role-based panels
- Auth state persisted via localStorage
- API integration through Axios interceptor with JWT token

## 4) API Endpoints List

### Auth
- `POST /api/auth/register` - Register user/vendor
- `POST /api/auth/login` - Login and receive JWT

### Menus
- `GET /api/menus` - Browse available menus
- `GET /api/menus/vendors` - Vendor listing with ratings and price range
- `GET /api/menus/vendor/my` - Vendor's own menu list
- `POST /api/menus` - Add daily menu (vendor)
- `PUT /api/menus/:id` - Edit menu (vendor)
- `DELETE /api/menus/:id` - Delete menu (vendor)

### Orders
- `POST /api/orders` - Place order (user, dummy online payment)
- `GET /api/orders/my` - Order history (user)
- `GET /api/orders/vendor` - Orders received (vendor)
- `PATCH /api/orders/vendor/:id/status` - Update order status (vendor)
- `GET /api/orders/admin/all` - All orders (admin)

### Admin
- `GET /api/admin/vendors/pending` - Pending vendor approvals
- `PATCH /api/admin/vendors/:id/approve` - Approve vendor
- `PATCH /api/admin/vendors/:id/block` - Block/unblock vendor
- `GET /api/admin/users` - View all users

### Reviews (Optional feature implemented)
- `POST /api/reviews` - Add/update vendor rating and review

## 5) Database Models

- **User**: name, email, password, role, approval/block flags, address, phone
- **Menu**: vendor, title, description, date, price, availability
- **Order**: user, vendor, cart items, amount, payment info, status
- **Review**: user, vendor, rating, comment

## 6) How to Run Locally

### Prerequisites
- Node.js 18+
- MongoDB local instance

### Backend
```bash
cd backend
cp .env.example .env
npm install
npm run seed
npm run dev
```

### Frontend
```bash
cd frontend
npm install
# Optional if backend URL differs:
# echo "VITE_API_URL=http://localhost:5000/api" > .env
npm run dev
```

Open: `http://localhost:5173`

### Sample Credentials (after seed)
- Admin: `admin@lunchhome.com / Admin@123`
- User: `user@lunchhome.com / User@123`
- Vendor: `vendor@lunchhome.com / Vendor@123`

## 7) Deployment Guide

### Backend Deployment (Render/Railway/EC2)
1. Set environment variables from `.env.example`.
2. Use `npm install && npm start` as build/start commands.
3. Provide managed MongoDB URI (MongoDB Atlas).
4. Set `CLIENT_URL` to deployed frontend URL.

### Frontend Deployment (Vercel/Netlify)
1. Build command: `npm run build`
2. Publish directory: `dist`
3. Set env variable `VITE_API_URL=https://<backend-domain>/api`

### Production Notes
- Move JWT secret to secure secret manager.
- Enable HTTPS everywhere.
- Replace dummy payment with actual gateway provider.
- Add notifications (email/SMS/push) and subscription plan cron jobs.
