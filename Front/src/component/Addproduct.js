import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';


export default function AddProduct() {
    const navigate = useNavigate();
    const [product, setProduct] = useState({
        productName: "",
        description: "",
        category: "",
        price: "",
        stock: "",
    });

    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);

    const handleChange = (e) => {
        setProduct({
            ...product,
            [e.target.name]: e.target.value
        });
    };

    const handleImage = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setImagePreview(URL.createObjectURL(file)); // Create local URL for preview
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const adminToken = localStorage.getItem("adminToken");

            const formData = new FormData();
            formData.append("productName", product.productName);
            formData.append("description", product.description);
            formData.append("category", product.category);
            formData.append("price", product.price);
            formData.append("stock", product.stock);

            if (image) {
                formData.append("image", image);
            }

            const response = await axios.post(
                process.env.REACT_APP_API_PATH+"/api/products",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${adminToken}`,
                        "Content-Type": "multipart/form-data"
                    }
                }
            );
            console.log(response.data);
            // alert("Product Added Successfully");
            Swal.fire({
                icon: "success",
                title: "Product Added Successfully",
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
                    <h3 className="card-title mb-1 fs-4 fw-bold text-dark">Add New Product</h3>
                </div>

                {/* Form Body */}
                <div className="card-body p-4">
                    <form onSubmit={handleSubmit}>

                        <div className="row g-3">
                            {/* Product Name */}
                            <div className="col-12">
                                <label className="form-label fw-semibold text-secondary">
                                    Product Name
                                </label>
                                <input
                                    type="text"
                                    name="productName"
                                    className="form-control py-2"
                                    placeholder="e.g., Wireless Headphones"
                                    value={product.productName}
                                    onChange={handleChange}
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
                                    name="category"
                                    className="form-control py-2"
                                    placeholder="e.g., Electronics"
                                    value={product.category}
                                    onChange={handleChange}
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
                                        name="price"
                                        className="form-control py-2"
                                        placeholder="0.00"
                                        value={product.price}
                                        onChange={handleChange}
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
                                    name="stock"
                                    className="form-control py-2"
                                    placeholder="0"
                                    value={product.stock}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* Description */}
                            <div className="col-12">
                                <label className="form-label fw-semibold text-secondary">
                                    Description
                                </label>
                                <textarea
                                    name="description"
                                    className="form-control"
                                    rows="4"
                                    placeholder="Provide details about the product's features, dimensions..."
                                    value={product.description}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* Image Section */}
                            <div className="col-12 mt-4 pt-3 border-top">
                                <h6 className="fw-semibold text-secondary mb-3">Product Media</h6>

                                <div className="row align-items-center g-3">
                                    {/* Preview container (Only displays if an image is selected) */}
                                    {imagePreview && (
                                        <div className="col-auto text-center">
                                            <p className="small text-muted mb-2">Image Preview</p>
                                            <div
                                                className="border border-primary rounded-3 p-1 bg-light d-flex align-items-center justify-content-center"
                                                style={{ width: "110px", height: "110px" }}
                                            >
                                                <img
                                                    src={imagePreview}
                                                    className="img-fluid rounded-2"
                                                    style={{ maxHeight: "100%", objectFit: "contain" }}
                                                    alt="preview"
                                                />
                                            </div>
                                        </div>
                                    )}

                                    {/* File Input Selection */}
                                    <div className="col">
                                        <label className="form-label small text-muted">Upload Product Image</label>
                                        <input
                                            type="file"
                                            className="form-control"
                                            accept="image/*"
                                            onChange={handleImage}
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
                                Save Product
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}