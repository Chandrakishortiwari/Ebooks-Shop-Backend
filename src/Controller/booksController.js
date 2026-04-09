import AllBooksList from "../Models/bookslist.js";

export const addbooks = async (req, res) => {
  try {
    const { title, author, category, price, stock, image, description } =
      req.body;
    if (!title || !author || !category || !price || !stock) {
      return res.status(400).json({
        success: false,
        msg: "Requrired Filled not Fullfiled",
      });
    }

    const addBook = await new AllBooksList({
      title,
      author,
      category,
      price,
      stock,
      image,
      description,
    });

    const response = await addBook.save();
    return res.status(201).json({
      success: true,
      msg: "Add books Succesfully!",
      data: response,
    });
  } catch (error) {
    console.error("Registration Error:", error);
    return res.status(400).json({
      success: false,
      msg: error.message || "Something went wrong",
    });
  }
};

export const getallbook = async (req, res) => {
  try {
    const data = await AllBooksList.find();
    return res.status(201).json({
      success: true,
      msg: "Get all book successfully",
      data: data,
    });
  } catch (error) {
    console.error("Registration Error:", error);
    return res.status(400).json({
      success: false,
      msg: error.message || "Something went wrong",
    });
  }
};

export const updatebook = async (req, res) => {
  try {
    const { title, author, category, price, stock, image, description } =
      req.body;
    const bookId = req.params.id;
    console.log(bookId);

    const Isupdate = await AllBooksList.findByIdAndUpdate(
      bookId,
      { title, author, category, price, stock, image, description },
      { new: true }, // updated document return kare
    );
    if (!Isupdate) {
      return res.status(400).json({ message: "No fields to update" });
    }

    const upDatedData = await AllBooksList.findById(bookId);
    return res.status(201).json({
      success: true,
      msg: "book Updated Succesfully!",
      data: upDatedData,
    });
  } catch (error) {
    console.error("Registration Error:", error);
    return res.status(400).json({
      success: false,
      msg: error.message || "Something went wrong",
    });
  }
};

export const deletebook = async (req, res) => {
  try {
    const BookId = req.params.id;

    const deletedBook = await AllBooksList.findByIdAndDelete(BookId);
    console.log(deletebook);
    
    if (!BookId) {
      return res.status(400).json({ message: "No field deletes" });
    }

    return res.status(201).json({
      success: true,
      msg: "Books Delated Succesfully!",
      data: deletebook,
    });
  } catch (error) {
    console.error("Registration Error:", error);
    return res.status(400).json({
      success: false,
      msg: error.message || "Something went wrong",
    });
  }
};
