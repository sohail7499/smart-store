import sql, { type ConnectionPool } from 'mssql';

// - request.input() → parameters bind karta hai.
// - request.query() → us request ke parameters ke saath SQL query execute karta hai.

const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER!,
  database: process.env.DB_DATABASE,
  port: Number(process.env.DB_PORT),

  options: {
    trustServerCertificate: true,
  },
};

// Connection Pool database ke saath connections ko manage karta hai.
// Jab database connection establish hota hai, toh uska Pool yahan store hota hai.
// Isse hum baad mein isi Pool ka use karke database connection close kar sakte hain.
// Starting mein null hai kyunki abhi database connection establish nahi hua hai.
let connectedPool: ConnectionPool | null = null;

export const connectDB = async () => {
  try {
    // SQL Server ke saath database connection establish karta hai.
    // await ka matlab: connection successfully banne tak wait karo.
    connectedPool = await sql.connect(config);

    console.log('Database connected successfully');
  } catch (error) {
    // Agar connection fail hua, toh error index.ts tak bhej do.
    throw error;
  }
};

export const getProducts = async () => {
  try {
    // sql.query() SQL Server ko SQL command bhejkar execute karta hai.
    // Yahan SELECT query Products table ke saare records fetch karti hai.
    // await query execute hone aur result aane tak wait karta hai.
    const result = await sql.query`
      SELECT * FROM dbo.Products
    `;

    // recordset mein SQL Server se mili actual rows hoti hain.
    return result.recordset;
  } catch (error) {
    console.error('Failed to fetch products', error);

    // Error ko index.ts ke route ke catch block tak bhej do.
    throw error;
  }
};

export const getProductById = async (productId: number) => {
  try {
    const request = new sql.Request();

    request.input('productId', sql.Int, productId);

    const result = await request.query(
      `SELECT * FROM dbo.Products
      WHERE ProductId = @productId
      `,
    );
    return result.recordset[0];
  } catch (error) {
    console.error('Failed to fetch products', error);
    throw error;
  }
};

export const insertInput = async (product: {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  stock: number;
}) => {
  try {
    // SQL Server ko request bhejne ke liye Request object.
    const request = new sql.Request();
    // Next: product ki values bind karenge.
    request.input('DummyJsonId', sql.Int, product.id);
    request.input('title', sql.NVarChar(200), product.title);
    request.input('price', sql.Decimal(10, 2), product.price);
    request.input('description', sql.NVarChar(sql.MAX), product.description);
    request.input('category', sql.NVarChar(200), product.category);
    request.input('stock', sql.Int, product.stock);

    // Next: INSERT query execute karenge.
    const result = await request.query(`
        IF NOT EXISTS(
        SELECT 1
        FROM dbo.Products
        WHERE DummyJsonId = @DummyJsonId
        )
        BEGIN
        INSERT INTO dbo.Products (DummyJsonId, title, price, description, category, stock)
      VALUES(@DummyJsonId, @title, @price, @description, @category, @stock)

        END
      `);
    return result;
  } catch (error) {
    console.error('Failed to insert product:', error);
    throw error;
  }
};

export const closeDB = async () => {
  if (connectedPool) {
    await connectedPool.close();
    connectedPool = null;
  }
};

export const updateProductThumbnail = async (product: { id: number; thumbnail: string }) => {
  try {
    const request = new sql.Request();

    request.input('DummyJsonId', sql.Int, product.id);
    request.input('thumbnail', sql.NVarChar(500), product.thumbnail);

    const result = await request.query(`
      UPDATE dbo.Products
      SET thumbnail = @thumbnail
      WHERE DummyJsonId = @DummyJsonId
      `);
    return result;
  } catch (error) {
    console.error('Failed to insert product:', error);
    throw error;
  }
};

export const addToCart = async (productId: number) => {
  try {
    const request = new sql.Request();
    request.input('ProductId', sql.Int, productId);

    const cartResult = await request.query(`
      IF EXISTS (
      SELECT 1 
      FROM dbo.CartItem
      WHERE ProductId = @ProductId
      )
      BEGIN
      UPDATE CartItem
      SET quantity = quantity + 1
      WHERE ProductId = @ProductId
      END
      ELSE 
      BEGIN
       INSERT INTO dbo.CartItem (ProductId, Quantity, AddedAt)
        VALUES (@ProductId, 1, SYSDATETIME())

      END
      `);
    return cartResult;
  } catch (error) {
    console.error('Failed to insert quantity:', error);
    throw error;
  }
};

export const getCart = async () => {
  try {
    const result = await sql.query(`
      SELECT
    p.ProductId,
    p.title,
    p.price,
    p.thumbnail,
    c.quantity
    FROM dbo.CartItem AS c
    INNER JOIN dbo.Products AS p
    ON p.ProductId = c.productId;
      `);
    return result.recordset;
  } catch (error) {
    console.error('Failed to fetch cart', error);
    throw error;
  }
};

export const removeFromCart = async (productId: number) => {
  try {
    const request = new sql.Request();
    request.input('ProductId', sql.Int, productId);

    const result = await request.query(`
      DELETE FROM dbo.CartItem
      WHERE ProductId = @ProductId
      `);
    return result;
  } catch (error) {
    console.error('Failed to remove product from cart:', error);
    throw error;
  }
};

export const updateCartQuantity = async (productId: number, quantity: number) => {
  try {
    const request = new sql.Request();

    request.input('ProductId', sql.Int, productId);
    request.input('quantity', sql.Int, quantity);

    const result = await request.query(`
      UPDATE dbo.CartItem
      SET quantity = @quantity
      WHERE ProductId = @ProductId
      `);
    return result;
  } catch (error) {
    console.error('Failed to update cart quantity:', error);
    throw error;
  }
};
