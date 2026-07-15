import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';

export default function UpdateProduct() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [productName, setProductName] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("");
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [oldImage, setOldImage] = useState("");

    // Get Single Product
    const getProduct = async () => {
        try {
            const adminToken = localStorage.getItem("adminToken");
            const response = await axios.get(
                process.env.REACT_APP_API_PATH + `/api/products/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${adminToken}`
                    }
                }
            );
            const product = response.data.product;

            setProductName(product.productName);
            setDescription(product.description);
            setCategory(product.category);
            setPrice(product.price);
            setStock(product.stock);
            setOldImage(product.image);
        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    useEffect(() => {
        if (id) {
            getProduct();
        }
    }, [id]);

    // Handle Image Selection and local preview
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    // Update Product
    const updateProduct = async (e) => {
        e.preventDefault();
        try {
            const adminToken = localStorage.getItem("adminToken");
            const formData = new FormData();

            formData.append("productName", productName);
            formData.append("description", description);
            formData.append("category", category);
            formData.append("price", price);
            formData.append("stock", stock);

            if (image) {
                formData.append("image", image);
            }
            await axios.put(
                process.env.REACT_APP_API_PATH+ `/api/products/${id}`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${adminToken}`,
                        "Content-Type": "multipart/form-data"
                    }
                }
            );
            // alert("Product Updated Successfully");
            Swal.fire({
                icon: "success",
                title: "Product Updated Successfully",
                confirmButtonColor: "#198754",
            });
            navigate("/dashboard/products");
        } catch (error) {
            // console.log(error.response?.data || error.message);
            Swal.fire({
                icon: "error",
                text:
                    error.response?.data || error.message,
                confirmButtonColor: "#d33",
            });
        }
    };

    return (
        <div className="container py-5" style={{ maxWidth: "800px" }}>
            <div className="card shadow-sm border-0 rounded-3">

                {/* Header */}
                <div className="card-header bg-white border-bottom py-3 px-4">
                    <h3 className="card-title mb-1 fs-4 fw-bold text-dark">Update Product</h3>
                    <p className="text-muted mb-0 small">Modify details to update your product inventory.</p>
                </div>

                {/* Form Body */}
                <div className="card-body p-4">
                    <form onSubmit={updateProduct}>

                        <div className="row g-3">
                            {/* Product Name */}
                            <div className="col-12">
                                <label className="form-label fw-semibold text-secondary">
                                    Product Name
                                </label>
                                <input
                                    type="text"
                                    className="form-control py-2"
                                    placeholder="e.g., Wireless Headphones"
                                    value={productName}
                                    onChange={(e) => setProductName(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Category */}
                            <div className="col-12">
                                <label className="form-label fw-semibold text-secondary">
                                    Category
                                </label>
                                <input
                                    type="text"
                                    className="form-control py-2"
                                    placeholder="e.g., Electronics"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Price */}
                            <div className="col-md-6">
                                <label className="form-label fw-semibold text-secondary">
                                    Price
                                </label>
                                <div className="input-group">
                                    <span className="input-group-text">$</span>
                                    <input
                                        type="number"
                                        className="form-control py-2"
                                        placeholder="0.00"
                                        value={price}
                                        onChange={(e) => setPrice(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Stock */}
                            <div className="col-md-6">
                                <label className="form-label fw-semibold text-secondary">
                                    Stock Quantity
                                </label>
                                <input
                                    type="number"
                                    className="form-control py-2"
                                    placeholder="0"
                                    value={stock}
                                    onChange={(e) => setStock(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Description */}
                            <div className="col-12">
                                <label className="form-label fw-semibold text-secondary">
                                    Description
                                </label>
                                <textarea
                                    className="form-control"
                                    rows="4"
                                    placeholder="Provide details about the product's features, materials..."
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Media Section */}
                            <div className="col-12 mt-4 pt-3 border-top">
                                <h6 className="fw-semibold text-secondary mb-3">Product Images</h6>

                                <div className="row align-items-center g-3">
                                    {/* Existing Image display */}
                                    {oldImage && (
                                        <div className="col-auto text-center">
                                            <p className="small text-muted mb-2">Current Image</p>
                                            <div
                                                className="border rounded-3 p-1 bg-light d-flex align-items-center justify-content-center"
                                                style={{ width: "110px", height: "110px" }}
                                            >
                                                <img
                                                    src={process.env.REACT_APP_API_PATH + `/uploads/${oldImage}`}
                                                    className="img-fluid rounded-2"
                                                    style={{ maxHeight: "100%", objectFit: "contain" }}
                                                    alt="current product"
                                                />
                                            </div>
                                        </div>
                                    )}

                                    {/* Arrow indicator if there is a new preview */}
                                    {imagePreview && (
                                        <div className="col-auto d-none d-sm-block px-1">
                                            <span className="fs-3 text-secondary">→</span>
                                        </div>
                                    )}

                                    {/* New Image Preview display */}
                                    {imagePreview && (
                                        <div className="col-auto text-center">
                                            <p className="small text-success mb-2 fw-semibold">New Preview</p>
                                            <div
                                                className="border border-success rounded-3 p-1 bg-light d-flex align-items-center justify-content-center"
                                                style={{ width: "110px", height: "110px" }}
                                            >
                                                <img
                                                    src={imagePreview}
                                                    className="img-fluid rounded-2"
                                                    style={{ maxHeight: "100%", objectFit: "contain" }}
                                                    alt="new preview"
                                                />
                                            </div>
                                        </div>
                                    )}

                                    {/* File Input Selection */}
                                    <div className="col">
                                        <label className="form-label small text-muted">Upload New Image (Optional)</label>
                                        <input
                                            type="file"
                                            className="form-control"
                                            accept="image/*"
                                            onChange={handleImageChange}
                                        />
                                        <div className="form-text">Supports JPEG, PNG or WebP formats.</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Actions buttons */}
                        <div className="d-flex justify-content-end gap-2 mt-5 pt-3 border-top">
                            <button
                                type="button"
                                onClick={() => navigate("/dashboard/products")}
                                className="btn btn-outline-secondary px-4 py-2"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="btn btn-primary px-4 py-2 fw-semibold"
                            >
                                UPDATE PRODUCT
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}