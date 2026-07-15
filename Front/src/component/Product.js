import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';
import "../CSS/Product.css";
export default function Product() {
    const navigate = useNavigate();

    const [products, setProducts] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalProducts, setTotalProducts] = useState(0);

    const [search, setSearch] = useState("");
    const [searchBy, setSearchBy] = useState("productName");

    const limit = 7;

    // Font Configuration Styles based on your specifications
    const typography = {
        fontFamily: "Arial, Helvetica, sans-serif",
        mainHeading: { fontSize: "35px", fontWeight: "400" }, // ~34-36px, regular
        breadcrumb: { fontSize: "14px", fontWeight: "400" }, // ~14px, regular
        buttonText: { fontSize: "14px", fontWeight: "600" }, // ~14px, medium/bold
        tableHeader: { fontSize: "14px", fontWeight: "600" }, // ~14px, bold/600
        tableBody: { fontSize: "14px", fontWeight: "400" }, // ~14px, regular
        searchLabel: { fontSize: "14px", fontWeight: "700" }, // ~14px, bold
        inputText: { fontSize: "14px", fontWeight: "400" } // ~14px, regular
    };

    // Get Products
    const getProducts = async () => {
        try {
            const adminToken = localStorage.getItem("adminToken");

            if (!adminToken) {
                console.log("Admin token missing");
                return;
            }

            if (searchBy === "price" && search !== "" && isNaN(search)) {
                setProducts([]);
                setTotalPages(1);
                setTotalProducts(0);
                return;
            }

            if (searchBy === "stock" && search !== "" && isNaN(search)) {
                setProducts([]);
                setTotalPages(1);
                setTotalProducts(0);
                return;
            }

            const response = await axios.get(
                process.env.REACT_APP_API_PATH + `/api/products?page=${page}&limit=${limit}&search=${search}&searchBy=${searchBy}`,
                {
                    headers: {
                        Authorization: `Bearer ${adminToken}`
                    }
                }
            );

            if (Array.isArray(response.data)) {
                setProducts(response.data);
                setTotalPages(1);
                setTotalProducts(response.data.length);
            } else {
                const productList = response.data.products ?? [];
                setProducts(productList);
                setTotalPages(response.data.totalPages || 1);
                setTotalProducts(response.data.totalProducts || 0);
            }

        } catch (error) {
            Swal.fire({
                icon: "error",
                text: error.response?.data || error.message,
                confirmButtonColor: "#d33",
            });
        }
    };

    useEffect(() => {
        getProducts();
    }, [page, search, searchBy]);

    // Delete Product
    const deleteProduct = async (id) => {
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "You want to delete this product?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, delete it!",
            cancelButtonText: "Cancel"
        });
        if (!result.isConfirmed) {
            return;
        }
        try {
            const adminToken = localStorage.getItem("adminToken");

            await axios.delete(
                process.env.REACT_APP_API_PATH+ `/api/products/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${adminToken}`
                    }
                }
            );
            getProducts();
        } catch (error) {
            Swal.fire({
                icon: "error",
                text: error.response?.data || error.message,
                confirmButtonColor: "#d33",
            });
        }
    };

    return (
        <div className="container py-4" style={{ fontFamily: typography.fontFamily }}>

            {/* Professional Breadcrumb Component Added */}
            <nav aria-label="breadcrumb" className="mb-2">
                <ol className="breadcrumb mb-0" style={typography.breadcrumb}>
                    <li className="breadcrumb-item"><a href="/dashboard" className="text-decoration-none text-secondary">Dashboard</a></li>
                    <li className="breadcrumb-item active text-dark" aria-current="page">Products</li>
                </ol>
            </nav>

            {/* Upper Header Row */}
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
                <div className="d-flex align-items-center gap-3">
                    <h2 className="mb-0 text-dark" style={typography.mainHeading}>Product List</h2>
                    <span className="badge bg-primary rounded-pill px-3 py-2" style={typography.tableBody}>
                        {totalProducts} {totalProducts === 1 ? 'Product' : 'Products'} Listed
                    </span>
                </div>
                <button
                    onClick={() => navigate("/dashboard/addproduct")}
                    className="btn btn-primary d-flex align-items-center gap-2 px-4 py-2 shadow-sm"
                    style={typography.buttonText}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" className="bi bi-plus-lg" viewBox="0 0 16 16">
                        <path fillRule="evenodd" d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2" />
                    </svg>
                    Add New Product
                </button>
            </div>

            {/* Filter and Search Bar Card */}
            <div className="card border-0 shadow-sm p-3 mb-4 bg-white rounded-3">
                <div className="row g-2 align-items-center">
                    {/* Search Field Label & Dropdown */}
                    <div className="col-12 col-md-3">
                        <label className="form-label mb-1 text-secondary" style={typography.searchLabel}>Filter Criteria</label>
                        <select
                            value={searchBy}
                            onChange={(e) => setSearchBy(e.target.value)}
                            className="form-select border-gray-300 py-2"
                            style={typography.inputText}
                        >
                            <option value="productName">Product Name</option>
                            <option value="category">Category</option>
                            <option value="price">Price</option>
                            <option value="stock">Stock</option>
                        </select>
                    </div>

                    {/* Search Text Label & Input */}
                    <div className="col-12 col-md-5">
                        <label className="form-label mb-1 text-secondary" style={typography.searchLabel}>Search Keywords</label>
                        <input
                            type="text"
                            placeholder={`Search by ${searchBy === "productName" ? "product name" : searchBy}...`}
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="form-control border-gray-300 py-2"
                            style={typography.inputText}
                        />
                    </div>

                    {/* Action Buttons */}
                    <div className="col-12 col-md-4 d-flex gap-2 align-self-end">
                        <button
                            onClick={() => {
                                setPage(1);
                                getProducts();
                            }}
                            className="btn btn-dark w-100 py-2"
                            style={typography.buttonText}
                        >
                            Search
                        </button>
                        <button
                            onClick={() => {
                                setSearch("");
                                setSearchBy("productName");
                                setPage(1);
                            }}
                            className="btn btn-outline-secondary w-100 py-2"
                            style={typography.buttonText}
                        >
                            Reset
                        </button>
                    </div>
                </div>
            </div>

            {/* Data Table Card */}
            <div className="card border-0 shadow-sm rounded-3 overflow-hidden">
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-light text-uppercase text-secondary">
                            <tr>
                                <th className="py-3 px-4" style={{ width: "100px", ...typography.tableHeader }}>Image</th>
                                <th className="py-3" style={typography.tableHeader}>Product Name</th>
                                <th className="py-3" style={{ maxWidth: "250px", ...typography.tableHeader }}>Description</th>
                                <th className="py-3" style={typography.tableHeader}>Category</th>
                                <th className="py-3" style={typography.tableHeader}>Price</th>
                                <th className="py-3" style={typography.tableHeader}>Stock</th>
                                <th className="py-3 text-end px-4" style={typography.tableHeader}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.length > 0 ? (
                                products.map((product) => (
                                    <tr key={product._id} style={typography.tableBody}>
                                        {/* Image Display */}
                                        <td className="py-3 px-4">
                                            {product.image ? (
                                                <div
                                                    className="border rounded-3 p-1 bg-light d-flex align-items-center justify-content-center overflow-hidden"
                                                    style={{ width: "64px", height: "64px" }}
                                                >
                                                    <img
                                                        src={process.env.REACT_APP_API_PATH + `/uploads/${product.image}`}
                                                        className="img-fluid rounded-2"
                                                        style={{ maxHeight: "100%", objectFit: "contain" }}
                                                        alt={product.productName}
                                                    />
                                                </div>
                                            ) : (
                                                <div
                                                    className="border rounded-3 bg-light d-flex align-items-center justify-content-center text-muted small"
                                                    style={{ width: "64px", height: "64px" }}
                                                >
                                                    No Image
                                                </div>
                                            )}
                                        </td>

                                        {/* Name */}
                                        <td className="py-3 fw-semibold text-dark">
                                            {product.productName}
                                        </td>

                                        {/* Description */}
                                        <td className="py-3 text-muted text-truncate" style={{ maxWidth: "250px" }}>
                                            {product.description || <span className="text-muted-50">N/A</span>}
                                        </td>

                                        {/* Category */}
                                        <td className="py-3">
                                            <span className="badge bg-light text-dark border px-2.5 py-1.5 rounded-3">
                                                {product.category}
                                            </span>
                                        </td>

                                        {/* Price */}
                                        <td className="py-3 fw-bold text-dark">
                                            {
                                                product.price
                                                    ? `₹ ${Number(product.price).toLocaleString("en-IN")}`
                                                    : <span className="text-muted">No Product Found</span>
                                            }
                                        </td>

                                        {/* Stock */}
                                        <td className="py-3">
                                            {
                                                product.stock !== undefined && product.stock !== null && product.stock !== ""
                                                    ? (
                                                        product.stock > 0 ? (
                                                            <span className="text-success fw-medium">
                                                                {product.stock} units
                                                            </span>
                                                        ) : (
                                                            <span className="badge bg-danger-subtle text-danger">
                                                                Out of Stock
                                                            </span>
                                                        )
                                                    )
                                                    : (
                                                        <span className="text-muted">
                                                            No Product Found
                                                        </span>
                                                    )
                                            }
                                        </td>

                                        {/* Actions */}
                                        <td className="py-3 text-end px-4">
                                            <div className="d-inline-flex gap-2">
                                                <button
                                                    onClick={() => navigate(`/dashboard/updateproduct/${product._id}`)}
                                                    className="btn btn-sm btn-outline-primary px-3 py-1.5"
                                                    style={typography.buttonText}
                                                >
                                                    Update
                                                </button>
                                                <button
                                                    onClick={() => deleteProduct(product._id)}
                                                    className="btn btn-sm btn-outline-danger px-3 py-1.5"
                                                    style={typography.buttonText}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" className="text-center py-5 text-muted">
                                        <p className="mb-1 fw-semibold fs-5">No Products Found</p>
                                        <p className="small mb-0 text-secondary">Try adjusting your filters or adding new items.</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Pagination Controls */}
            <div className="d-flex justify-content-between align-items-center mt-4" style={typography.tableBody}>
                <span className="text-secondary small">
                    Showing Page <strong>{page}</strong> of <strong>{totalPages}</strong>
                </span>
                <nav aria-label="Product navigation">
                    <ul className="pagination mb-0 gap-2">
                        {/* Previous */}
                        <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                            <button
                                className="btn btn-outline-secondary px-3 py-2"
                                disabled={page === 1}
                                onClick={() => setPage(page - 1)}
                                style={typography.buttonText}
                            >
                                Previous
                            </button>
                        </li>
                        {/* Page Numbers */}
                        {Array.from({ length: totalPages }, (_, index) => index + 1)
                            .map((pageNumber) => (
                                <li key={pageNumber}>
                                    <button
                                        className={`btn px-3 py-2 ${page === pageNumber ? "btn-primary" : "btn-outline-secondary"}`}
                                        onClick={() => setPage(pageNumber)}
                                        style={typography.buttonText}
                                    >
                                        {pageNumber}
                                    </button>
                                </li>
                            ))
                        }
                        {/* Next */}
                        <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
                            <button
                                className="btn btn-outline-secondary px-3 py-2"
                                disabled={page === totalPages}
                                onClick={() => setPage(page + 1)}
                                style={typography.buttonText}
                            >
                                Next
                            </button>
                        </li>
                    </ul>
                </nav>
            </div>
        </div>
    );
}