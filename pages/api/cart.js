

let cartItems = [];

export default async function handler(req, res) {
  if (req.method === 'GET') {
    return res.status(200).json({ cart: cartItems });
  } 
  
  if (req.method === 'POST') {
    const body = req.body;
    console.log("body----->", body);

    const quantity = body?.items?.[0]?.quantity;
    const productId = body?.items?.[0]?.id;

    cartItems.push({ productId, quantity });
    console.log(cartItems);

    return res.status(200).json({ 
      message: "Item added to cart", 
      cart: cartItems 
    });
  }
}
