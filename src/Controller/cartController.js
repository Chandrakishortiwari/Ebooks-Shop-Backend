import AllCartItem from "../Models/addCart.js";

export const addCartItem = async (req, res) => {
  try {
    const userid = req.user.id
    const { bookid} = req.body;
    console.log(userid);
    

    let cart = await AllCartItem.findOne({ userid });
    if (!cart) {
      cart = new AllCartItem({
        userid,
        item: [{ bookid, quantity: 1 }],
      });

      await cart.save();

      return res.status(201).json({
        success: true,
        msg: "Cart created & item added",
      });
    }

    const existingItem = cart.item.find((item) =>  item.bookid == bookid);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.item.push({ bookid, quantity: 1 });
    }

    await cart.save();

    return res.status(200).json({
      success: true,
      msg: "Item added to cart",
      cart,
    });
  } catch (error) {
    console.error("Registration Error:", error);
    return res.status(400).json({
      success: false,
      msg: error.message || "Something went wrong",
    });
  }
};

export const getCartByUser = async (req, res) => {
  try {
    const userid = req.user.id

    const cart = await AllCartItem.findOne({ userid: req.user.id })
      .populate("item.bookid");

    if (!cart) {
      return res.status(404).json({
        success: false,
        msg: "Cart not found",
      });
    }

    let totalItems = 0;
    let totalCost = 0;

    const updatedItems = cart.item.map((item) => {
      const quantity = item.quantity;
      const price = item.bookid?.price || 0;

      totalItems += quantity;
      totalCost += quantity * price;

      return {
        book: item.bookid,
        quantity,
        subtotal: quantity * price,
      };
    });

    return res.status(200).json({
      success: true,
      cart: {
        userid: cart.userid,
        items: updatedItems,
        totalItems,
        totalCost,
      },
    });

  } catch (error) {
    console.error("Get Cart Error:", error);
    return res.status(400).json({
      success: false,
      msg: error.message || "Something went wrong",
    });
  }
};