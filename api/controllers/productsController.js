import Product from "../models/productModels.js";
import mongoose from "mongoose";

const fileds = 'name price _id productImg'

export const allProducts = (req, res) => {
  Product.find()
  .select(fileds)
    .exec()
    .then((docs) => {
      const response = {
        count: docs.length,
        products: docs.map(doc => {
          return{
            _id: doc.id,
            name: doc.name,
            price: doc.price,
            request:{
              type: 'GET',
              URL: 'http://localhost:5353/products/' + doc._id
            }
          }
        })
      }
        res.status(200).json(response);
    })
    .catch((e) => {
      console.log(e);
      res.status(501).json({ error: e });
    });
}

export const createProduct = (req, res) => {
  console.log(req.file)
  const product = new Product({
    _id: new mongoose.Types.ObjectId(),
    name: req.body.name,
    price: req.body.price,
    productImg: req.file.path
  });
  product
    .save()
    .then((result) => {
      console.log(result);
      res.status(201).json({
        message: "Products created successfully",
        createdProduct: {
          name: result.name,
            price: result.price,
            productImg: result.productImg,
            request:{
              type: 'GET',
              URL: 'http://localhost:5353/products/' + result._id
            }
        },
      });
    })
    .catch((err) => {
      console.log(err), res.status(500).json({ error: err });
    });
}

export const getProductId = (req, res) => {
  const id = req.params.id;
  Product.findById(id)
  .select(fileds)
    .exec()
    .then((doc) => {
      console.log(doc);
      if (doc) {
        res.status(200).json(doc);
      } else {
        res.status(404).json({
          message: "no valid entry found  for provider id",
        });
      }
    })
    .catch((e) => {
      console.log(e);
      res.status(500).json({ error: e });
    });
}

export const updateProduct = async(req, res) => {
   try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },      
      { new: true }           
    );

    if (!updatedProduct) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.status(200).json({
      message: "Product updated successfully",
      product: updatedProduct
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export const deleteProduct = (req, res) => {
  const id = req.params.id;
  Product.deleteOne({ _id: id }).exec().then((result) => {
    res.status(200).json({
      mesage: 'product deleted!',
      result: result.name
    })
  }).catch((e)=>{
    res.status(500).json({error: e})
  });
}