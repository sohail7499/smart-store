import 'dotenv/config';
import cors, { type CorsOptions } from 'cors';
import {
  connectDB,
  getProducts,
  getProductById,
  addToCart,
  getCart,
  removeFromCart,
  updateCartQuantity,
} from './db.js';
import express from 'express';

// Express application create kar rahe hain
const app = express();
app.use(express.json());

const corsOptions: CorsOptions = {
  origin: 'http://localhost:4200',
};

app.use(cors(corsOptions));
// Server ka port number
const PORT = 3000;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.log('Database connection failed:', error);
  }
};

app.get('/', (req, res) => {
  res.send('Welcome to smart-store');
});

app.get('/api/health', (req, res) => {
  res.json({
    message: 'Smart Store API is running',
    status: 'success',
  });
});

app.get('/api/products', async (req, res) => {
  try {
    const products = await getProducts();
    res.json({
      products,
    });
  } catch (error) {
    console.error('failed', error);

    res.status(500).json({
      message: 'Failed to fetch products',
    });
  }
});

app.get('/api/products/:id', async (req, res) => {
  const productId = Number(req.params.id);

  if (!Number.isInteger(productId) || productId <= 0) {
    return res.status(400).json({
      message: 'Invalid product ID',
    });
  }

  try {
    const product = await getProductById(productId);

    if (!product) {
      return res.status(404).json({
        message: 'product not exist',
      });
    }
    return res.status(200).json({
      message: 'Product found',
      product: product,
    });
  } catch (error) {
    console.error('failed', error);

    res.status(500).json({
      message: 'Failed to fetch product',
    });
  }
});
startServer();

//POST /api/cart → cart mein product add karta hai.
app.post('/api/cart', async (req, res) => {
  const productId = Number(req.body.productId);
  console.log(productId);

  if (!Number.isInteger(productId) || productId <= 0) {
    return res.status(400).json({
      message: 'Invalid product ID',
    });
  }

  try {
    const product = await getProductById(productId);

    if (!product) {
      return res.status(404).json({
        message: 'Product not found',
      });
    }
    await addToCart(productId);
    return res.status(200).json({
      message: 'Product added',
      productId: productId,
    });
  } catch (error) {
    console.error('failed', error);

    res.status(500).json({
      message: 'Failed to add product to cart',
    });
  }
});

//GET /api/cart → cart mein already added products fetch karta hai.

app.get('/api/cart', async (req, res) => {
  try {
    const cartItem = await getCart();
    res.status(200).json({
      message: 'Cart fetched successfully',
      cartItem: cartItem,
    });
  } catch (error) {
    console.error('failed', error);

    res.status(500).json({
      message: 'Failed to fetch cart',
    });
  }
});

app.delete('/api/cart/:productId', async (req, res) => {
  const productId = Number(req.params.productId);

  if (!Number.isInteger(productId) || productId <= 0) {
    return res.status(400).json({
      message: 'Invalid product ID',
    });
  }
  try {
    const product = await getProductById(productId);
    if (!product) {
      return res.status(404).json({
        message: 'Product not found',
      });
    }

    const result = await removeFromCart(productId);
    if (result.rowsAffected[0] === 0) {
      return res.status(404).json({
        message: 'Product not found in cart',
      });
    } else {
      return res.status(200).json({
        message: 'Product removed from cart',
      });
    }
  } catch (error) {
    console.error('Failed to remove product from cart:', error);

    return res.status(500).json({
      message: 'Failed to remove product from cart',
    });
  }
});

app.patch('/api/cart/:productId', async (req, res) => {
  const productId = Number(req.params.productId);
  if (!Number.isInteger(productId) || productId <= 0) {
    return res.status(400).json({
      message: 'invalid productId',
    });
  }
  const quantity = Number(req.body.quantity);
  if (!Number.isInteger(quantity) || quantity <= 0) {
    return res.status(400).json({
      message: 'Invalid quantity',
    });
  }

  try {
    const product = await getProductById(productId);
    if (!product) {
      return res.status(404).json({
        message: 'Product not found',
      });
    }

    const result = await updateCartQuantity(productId, quantity);
    if (result.rowsAffected[0] === 0) {
      return res.status(404).json({
        message: 'product not found',
      });
    } else {
      return res.status(200).json({
        message: 'Cart quantity updated successfully',
      });
    }
  } catch (error) {
    console.error('Failed to update cart quantity:', error);
    return res.status(500).json({
      message: 'Failed to update cart quantity',
    });
  }
});
