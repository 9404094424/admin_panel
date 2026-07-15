const express = require("express");

const router = express.Router();

const upload = require("../middleware/upload");

const { adminProtect } = require("../middleware/adminmiddleware");


const {
  addProduct,
  getProducts,
  updateProduct,
  deleteProduct,
  searchProduct,
  getSingleProduct
} = require("../controller/productcontroller");


// Admin + Superadmin can add product
router.post(
  "/",
  adminProtect,
  upload.single("image"),
  addProduct
);


// Admin + Superadmin can view products
router.get(
  "/",
  adminProtect,
  getProducts
);


// Admin + Superadmin can search products
router.get(
  "/search",
  adminProtect,
  searchProduct
);


// Admin + Superadmin can update products
router.put(
  "/:id",
  adminProtect,
  upload.single("image"),
  updateProduct
);


// Admin + Superadmin can delete products
router.delete(
  "/:id",
  adminProtect,
  deleteProduct
);
//for single product
router.get("/:id", adminProtect, getSingleProduct);

module.exports = router;