import 'dotenv/config';
import { closeDB, connectDB, insertInput, updateProductThumbnail } from './db.js';

const importProducts = async () => {
  try {
    await connectDB();
    const response = await fetch('https://dummyjson.com/products?limit=0');
    if (!response.ok) {
      // console.log('Failed to fetch products from DummyJSON');
      throw new Error('Failed to fetch products from DummyJSON');
    }
    const data = await response.json();

    for (const product of data.products) {
      await insertInput(product);
      await updateProductThumbnail(product);
    }
  } catch (error) {
    console.error('failed', error);
    throw error;
  } finally {
    await closeDB();
  }
};
importProducts();
