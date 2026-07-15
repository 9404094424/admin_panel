const Product = require("../model/productmodel");
const fs = require("fs");
const path = require("path");

// Add Product
exports.addProduct = async (req, res) => {
    try {

        let imagePath = null;


        // If file is uploaded
        if (req.file) {
            imagePath = req.file.filename;
        }

        // If image is passed as text
        else if (req.body.image) {
            imagePath = req.body.image;
        }


        const product = await Product.create({
            productName: req.body.productName,
            description: req.body.description,
            category: req.body.category,
            price: req.body.price,
            stock: req.body.stock,
            image: imagePath,
        });


        res.status(201).json({
            success: true,
            message: "Product Added Successfully",
            product,
        });


    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message,
        });

    }
};
// Get All Products
exports.getProducts = async (req, res) => {
    console.log(req.query);
    try {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 7;

        const search = req.query.search || "";
        const searchBy = req.query.searchBy || "productName";

        const skip = (page - 1) * limit;

        let filter = {};

        if (search) {
            if (searchBy === "price" || searchBy === "stock") {
                filter[searchBy] = Number(search);
            } else {
                filter[searchBy] = {
                    $regex: search,
                    $options: "i",
                };
            }
        }

        const totalProducts = await Product.countDocuments(filter);

        const products = await Product.find(filter)
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            currentPage: page,
            totalPages: Math.ceil(totalProducts / limit),
            totalProducts,
            products,
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message,
        });
    }
};

// Search Product
exports.searchProduct = async (req, res) => {
    try {
        const keyword = req.query.name;

        const products = await Product.find({
            productName: {
                $regex: keyword,
                $options: "i",
            },
        });

        res.json(products);
    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
};
// Update Product
exports.updateProduct = async (req, res) => {
    try {
        const oldProduct = await Product.findById(req.params.id);
        if (!oldProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }
        const data = {
            productName: req.body.productName,
            description: req.body.description,
            category: req.body.category,
            price: req.body.price,
            stock: req.body.stock,
        };
        // If new image uploaded
        if (req.file) {
            // Delete old image
            if (oldProduct.image) {
                const oldImagePath = path.join(
                    process.cwd(),
                    "uploads",
                    oldProduct.image
                );
                if (fs.existsSync(oldImagePath)) {
                    fs.unlinkSync(oldImagePath);
                    console.log("Old image deleted");
                }
            }
            // Save new image name
            data.image = req.file.filename;
        }
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            data,
            {
                new: true
            }
        );
        res.json({
            success: true,
            message: "Product Updated",
            product
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};
//for single product
exports.getSingleProduct = async (req, res) => {
    try {

        const product = await Product.findById(req.params.id);


        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }


        res.json({
            success: true,
            product
        });


    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};
// Delete Product
exports.deleteProduct = async (req, res) => {

    try {

        const product = await Product.findById(req.params.id);


        if (!product) {

            return res.status(404).json({
                success: false,
                message: "Product not found"
            });

        }


        console.log("IMAGE NAME:", product.image);



        if (product.image) {

            const imagePath = path.join(
                process.cwd(),
                "uploads",
                product.image
            );


            console.log("DELETE PATH:", imagePath);



            if (fs.existsSync(imagePath)) {

                fs.unlinkSync(imagePath);

                console.log("Image deleted");

            }
            else {

                console.log("Image file not found");

            }

        }



        await Product.findByIdAndDelete(req.params.id);



        res.json({

            success: true,

            message: "Product deleted successfully"

        });



    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};