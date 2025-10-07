import mongoose from "mongoose";
import Order from '../models/orderModels.js'
import Product from '../models/productModels.js'

export const allOrders =  (req,res) => {
    Order.find().select('product quantity _id').then(docs => {
        res.status(200).json({
          orders: docs.map(doc => {
            return{
              _id: doc.id,
              quantity: doc.quantity,
              product: 'http://localhost:5353/products/' + doc.product
            }
          })
        })
    }).catch(e => {
        res.status(500).json({
            error: e
        })
    })
}

export const createOrder = async (req, res) => {
  try {
    const { id, quantity } = req.body;
    if (!id) {
      return res.status(400).json({
        error: 'productId is required'
      });
    }

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      });
    }

    const order = new Order({
      _id: new mongoose.Types.ObjectId(),
      product: id,
      quantity: quantity || 1
    });

    const savedOrder = await order.save();

    res.status(201).json({
      message: 'Order created successfully',
      createdOrder: {
        _id: savedOrder._id,
        quantity: savedOrder.quantity,
        product: savedOrder.product
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: error.message
    });
  }
}

export const getOrderId = (req,res) => {
    Order.findById(req.params.id).exec().then(order => {
        res.status(200).json({
          order: order
        })
      }
    ).catch(e => {
      res.status(500).json({
        error: e
      })
    })
}

export const deleteOrder = (req,res) => {
    Order.deleteOne({_id: req.params.id}).exec().then(del => {
      res.status(200).json({
        message: 'order deleted!',
        order: del
      })
    }).catch(e => {
      res.status(500).json({
        error: e
      })
    })
}