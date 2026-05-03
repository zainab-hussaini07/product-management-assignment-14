import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API_URL from "../services/api";
import { useAuth } from "../context/AuthContext";

function EditProduct() {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);

  const { id } = useParams();
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const fetchProduct = async () => {
    try {
      const response = await fetch(`${API_URL}/products/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.status === 401) {
        logout();
        navigate("/login");
        return;
      }

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch product");
      }

      setProduct({
        name: data.name,
        price: data.price,
        category: data.category,
        description: data.description,
      });
    } catch (error) {
      setError(error.message);
    } finally {
      setPageLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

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

      const response = await fetch(`${API_URL}/products/${id}`, {
        method: "PUT",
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
        throw new Error(data.message || "Failed to update product");
      }

      navigate("/products");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (pageLoading) {
    return (
      <div className="products-page">
        <div className="products-card">
          <p>Loading product...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>Edit Product</h1>
        <p>Update product details</p>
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
            {loading ? "Updating..." : "Update Product"}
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

export default EditProduct;