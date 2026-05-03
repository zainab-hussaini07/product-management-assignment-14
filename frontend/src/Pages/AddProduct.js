import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API_URL from "../services/api";
import { useAuth } from "../context/AuthContext";

function AddProduct() {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !product.name ||
      !product.price ||
      !product.category ||
      !product.description
    ) {
      setError("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(product),
      });

      const data = await response.json();

      if (response.status === 401) {
        logout();
        navigate("/login");
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || "Failed to add product");
      }

      navigate("/products");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>Add Product</h1>
        <p>Create a new product</p>
      </div>

      <div className="products-card">
        {error && <p className="auth-error">{error}</p>}

        <form className="product-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Product Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter product name"
              value={product.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Price</label>
            <input
              type="number"
              name="price"
              placeholder="Enter price"
              value={product.price}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Category</label>
            <input
              type="text"
              name="category"
              placeholder="Enter category"
              value={product.category}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              name="description"
              placeholder="Enter product description"
              value={product.description}
              onChange={handleChange}
            ></textarea>
          </div>

          <button className="auth-button" type="submit" disabled={loading}>
            {loading ? "Saving..." : "Save Product"}
          </button>

          <button
            type="button"
            className="cancel-btn"
            onClick={() => navigate("/products")}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddProduct;