const db = require("../config/db");

const createOrderFromCart = async (userId) => {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const [cartItems] = await connection.execute(
      `SELECT c.product_id, c.quantity, p.price, p.stock
       FROM cart c
       JOIN products p ON p.id = c.product_id
       WHERE c.user_id = ?`,
      [userId]
    );

    if (!cartItems.length) {
      throw new Error("Your cart is empty.");
    }

    for (const item of cartItems) {
      if (item.quantity > item.stock) {
        throw new Error("One or more cart items exceed available stock.");
      }
    }

    const totalPrice = cartItems.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);

    const [orderResult] = await connection.execute(
      "INSERT INTO orders (user_id, total_price, status) VALUES (?, ?, 'Pending')",
      [userId, totalPrice]
    );

    const orderId = orderResult.insertId;

    for (const item of cartItems) {
      await connection.execute(
        "INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)",
        [orderId, item.product_id, item.quantity, item.price]
      );
      await connection.execute("UPDATE products SET stock = stock - ? WHERE id = ?", [item.quantity, item.product_id]);
    }

    await connection.execute("DELETE FROM cart WHERE user_id = ?", [userId]);
    await connection.commit();
    return orderId;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};

const getOrders = async (user) => {
  const params = [];
  let sql = `SELECT o.*, u.name AS customer_name, u.email AS customer_email
             FROM orders o
             JOIN users u ON u.id = o.user_id`;

  if (user.role !== "admin") {
    sql += " WHERE o.user_id = ?";
    params.push(user.id);
  }

  sql += " ORDER BY o.created_at DESC";
  const [orders] = await db.execute(sql, params);

  for (const order of orders) {
    const [items] = await db.execute(
      `SELECT oi.*, p.title, p.image
       FROM order_items oi
       JOIN products p ON p.id = oi.product_id
       WHERE oi.order_id = ?`,
      [order.id]
    );
    order.items = items;
  }

  return orders;
};

const updateOrderStatus = async (id, status) => {
  await db.execute("UPDATE orders SET status = ? WHERE id = ?", [status, id]);
};

module.exports = { createOrderFromCart, getOrders, updateOrderStatus };
