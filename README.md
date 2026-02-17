# 🍔 Food Delivery App — Backend

REST API backend for the Food Delivery application, built with **Express.js**, **MongoDB**, and **Stripe** for payments.

## 🚀 Deployment (Render)

### Environment Variables

Set these in the **Render dashboard** → Environment:

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret key for JWT token signing |
| `STRIPE_SECRET_KEY` | Stripe secret API key |
| `FRONTEND_URL` | Deployed frontend URL(s), comma-separated (e.g. `https://food-del-frontend.vercel.app,https://food-del-admin.vercel.app`) |

> `PORT` is automatically set by Render — no need to add it.

### Deploy Steps

1. Connect this repo on [Render](https://render.com) → **New Web Service**
2. **Build Command:** `npm install`
3. **Start Command:** `npm start`
4. Add the environment variables listed above
5. Deploy!

## 🛠️ Local Development

```bash
npm install
npm run server
```

Create a `.env` file:
```env
PORT=4000
JWT_SECRET="your_jwt_secret"
STRIPE_SECRET_KEY="your_stripe_key"
MONGODB_URI="your_mongodb_uri"
FRONTEND_URL="http://localhost:5173,http://localhost:5174"
```

## 📁 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/food/list` | List all food items |
| POST | `/api/food/add` | Add a food item |
| POST | `/api/food/remove` | Remove a food item |
| POST | `/api/user/register` | Register a user |
| POST | `/api/user/login` | Login a user |
| POST | `/api/cart/add` | Add item to cart |
| POST | `/api/cart/remove` | Remove item from cart |
| POST | `/api/cart/get` | Get cart data |
| POST | `/api/order/place` | Place an order |
| POST | `/api/order/verify` | Verify payment |
| POST | `/api/order/userorders` | Get user orders |
| GET | `/api/order/list` | List all orders (admin) |
| POST | `/api/order/status` | Update order status |

## 🔗 Related Repos

- **Frontend:** [food-del-frontend](https://github.com/Govind-Soni1/food-del-frontend)
- **Admin Panel:** [food-del-admin](https://github.com/Govind-Soni1/food-del-admin)
