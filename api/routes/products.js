import express from "express";
import multer from "multer";
import checkAuth from "../../middleware/ check_auth.js";
import { allProducts, createProduct, deleteProduct, getProductId, updateProduct } from "../controllers/productsController.js";

const storage = multer.diskStorage({
  destination: function (req, file, cb){
    cb(null, './uploads/')
  },
  filename: function(req, file, cb){
    cb(null, new Date().toISOString() + file.originalname)
  }
})

const fileFilter = (req, file, cb) => {
  if(file.mimetype === 'image/jpeg' || file.mimetype === 'image/png'){
    cb(null, true)
  } else{
    cb(null, false)
  }
}

const upload = multer({
  storage: storage,
  fileFilter: fileFilter
}) 

const router = express.Router();

router.get("/", allProducts);

router.post("/", upload.single('productImg') , checkAuth , createProduct);

router.get("/:id",  getProductId);

router.patch("/:id", checkAuth, updateProduct);

router.delete("/:id", checkAuth, deleteProduct);

export default router;
