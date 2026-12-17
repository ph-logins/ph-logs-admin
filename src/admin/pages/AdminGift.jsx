import { useEffect, useState } from "react";
import axios from "axios";

import {
  FiPlus,
  FiUpload,
  FiEdit2,
  FiTrash2,
  FiX,
  FiGift,
} from "react-icons/fi";

import "../../styles/admin-gift.css";

const API_URL = process.env.REACT_APP_API_URL;

const categories = [
  "Entertainment",
  "Gaming",
  "Digital Gift",
  "Shopping",
  "Music",
  "Other",
];

export default function AdminGift() {
  const [gifts, setGifts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [preview, setPreview] = useState("");

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    image: null,
  });

  const token = localStorage.getItem("token");

  const authConfig = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  // Fetch all gifts
  const fetchGifts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `${API_URL}/api/gifts/admin`,
        authConfig
      );

      const data = response.data;

      setGifts(
        Array.isArray(data)
          ? data
          : data.gifts || data.data || []
      );
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message ||
        "Failed to load gift products."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGifts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Handle form input
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle image upload and preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image must not exceed 5MB.");
      return;
    }

    setError("");

    setForm((prev) => ({
      ...prev,
      image: file,
    }));

    setPreview(URL.createObjectURL(file));
  };

  // Reset form
  const resetForm = () => {
    setForm({
      name: "",
      category: "",
      price: "",
      image: null,
    });

    setPreview("");
    setEditingId(null);
  };

  // Add or update gift
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.category || !form.price) {
      setError("Please complete all required fields.");
      return;
    }

    if (!editingId && !form.image) {
      setError("Please upload a gift image.");
      return;
    }

    if (!Number.isFinite(Number(form.price)) || Number(form.price) <= 0) {
      setError("Enter a valid gift price.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const formData = new FormData();

      formData.append("name", form.name.trim());
      formData.append("category", form.category);
      formData.append("price", form.price);

      if (form.image) {
        formData.append("image", form.image);
      }

      const config = {
        ...authConfig,
        headers: {
          ...authConfig.headers,
          "Content-Type": "multipart/form-data",
        },
      };

      if (editingId) {
        await axios.put(
          `${API_URL}/api/gifts/${editingId}`,
          formData,
          config
        );
      } else {
        await axios.post(
          `${API_URL}/api/gifts`,
          formData,
          config
        );
      }

      resetForm();
      await fetchGifts();

      alert(
        editingId
          ? "Gift updated successfully!"
          : "Gift uploaded successfully!"
      );
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // Edit gift
  const handleEdit = (gift) => {
    setEditingId(gift._id || gift.id);

    setForm({
      name: gift.name || "",
      category: gift.category || "",
      price: gift.price || "",
      image: null,
    });

    setPreview(gift.image || "");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete gift
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this gift?"
    );

    if (!confirmed) return;

    try {
      await axios.delete(
        `${API_URL}/api/gifts/${id}`,
        authConfig
      );

      setGifts((prev) =>
        prev.filter((gift) => (gift._id || gift.id) !== id)
      );

      if (editingId === id) {
        resetForm();
      }

      alert("Gift deleted successfully!");
    } catch (err) {
      console.error(err);

      alert(
        err.response?.data?.message ||
        "Failed to delete gift."
      );
    }
  };

  return (
    <div className="admin-gift-page">

      {/* Page Header */}
      <div className="admin-gift-header">
        <div>
          <h1>Gift Management</h1>
          <p>
            Upload and manage digital gift cards available
            to your customers.
          </p>
        </div>

        <div className="admin-gift-total">
          <FiGift />
          <span>{gifts.length} Products</span>
        </div>
      </div>

      {/* Upload Form */}
      <div className="admin-gift-form-card">

        <div className="admin-gift-form-heading">
          <div>
            <h3>
              {editingId ? "Edit Gift Product" : "Upload New Gift"}
            </h3>

            <p>
              Add product details and upload the gift image.
            </p>
          </div>

          {editingId && (
            <button
              type="button"
              className="admin-gift-cancel"
              onClick={resetForm}
            >
              <FiX /> Cancel
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit}>

          {/* Image Upload */}
          <div className="admin-gift-upload-section">
            <label>Gift Product Image</label>

            <label
              htmlFor="gift-image"
              className="admin-gift-upload-box"
            >
              {preview ? (
                <img
                  src={preview}
                  alt="Gift preview"
                  className="admin-gift-preview"
                />
              ) : (
                <>
                  <FiUpload size={30} />

                  <strong>Click to upload image</strong>

                  <span>
                    PNG, JPG or WEBP (Maximum 5MB)
                  </span>
                </>
              )}
            </label>

            <input
              id="gift-image"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleImageChange}
              hidden
            />

            {preview && (
              <button
                type="button"
                className="admin-gift-remove-image"
                onClick={() => {
                  setPreview("");
                  setForm((prev) => ({
                    ...prev,
                    image: null,
                  }));
                }}
              >
                Remove image
              </button>
            )}
          </div>

          {/* Product Details */}
          <div className="admin-gift-fields">

            <div className="admin-gift-field">
              <label>Gift Name *</label>

              <input
                type="text"
                name="name"
                placeholder="e.g. Netflix Gift Card"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="admin-gift-field">
              <label>Category *</label>

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              >
                <option value="">Select category</option>

                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="admin-gift-field">
              <label>Price (₦) *</label>

              <input
                type="number"
                name="price"
                placeholder="Enter selling price"
                min="1"
                value={form.price}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          {error && (
            <div className="admin-gift-error">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="admin-gift-submit"
            disabled={saving}
          >
            {saving ? (
              "Please wait..."
            ) : editingId ? (
              <>
                <FiEdit2 /> Update Gift
              </>
            ) : (
              <>
                <FiPlus /> Upload Gift
              </>
            )}
          </button>

        </form>
      </div>

      {/* Gift Products */}
      <div className="admin-gift-products">

        <div className="admin-gift-products-heading">
          <div>
            <h3>Uploaded Gifts</h3>
            <p>Manage your available gift products.</p>
          </div>

          <button
            type="button"
            onClick={fetchGifts}
            className="admin-gift-refresh"
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="admin-gift-empty">
            Loading gift products...
          </div>
        ) : gifts.length === 0 ? (
          <div className="admin-gift-empty">
            <FiGift size={35} />
            <h3>No gifts uploaded yet</h3>
            <p>Upload your first gift product above.</p>
          </div>
        ) : (
          <div className="admin-gift-table-wrapper">
            <table className="admin-gift-table">

              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {gifts.map((gift) => {
                  const id = gift._id || gift.id;

                  return (
                    <tr key={id}>

                      <td>
                        <div className="admin-gift-product-info">
                          <img
                            src={gift.image}
                            alt={gift.name}
                          />

                          <strong>{gift.name}</strong>
                        </div>
                      </td>

                      <td>{gift.category}</td>

                      <td className="admin-gift-table-price">
                        ₦{Number(gift.price).toLocaleString("en-NG")}
                      </td>

                      <td>
                        <span className={
                          gift.isActive === false
                            ? "gift-status inactive"
                            : "gift-status active"
                        }>
                          {gift.isActive === false
                            ? "Inactive"
                            : "Active"}
                        </span>
                      </td>

                      <td>
                        <div className="admin-gift-actions">

                          <button
                            type="button"
                            title="Edit"
                            onClick={() => handleEdit(gift)}
                          >
                            <FiEdit2 />
                          </button>

                          <button
                            type="button"
                            title="Delete"
                            className="delete"
                            onClick={() => handleDelete(id)}
                          >
                            <FiTrash2 />
                          </button>

                        </div>
                      </td>

                    </tr>
                  );
                })}
              </tbody>

            </table>
          </div>
        )}

      </div>

    </div>
  );
}
