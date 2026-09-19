import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddProduct = () => {
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    image: "",
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Purane products get karo
    const existingProducts =
      JSON.parse(localStorage.getItem("products")) || [];

    // Naya product add karo
    const newProduct = {
      id: Date.now(),
      ...product,
    };

    // LocalStorage me save karo
    localStorage.setItem(
      "products",
      JSON.stringify([...existingProducts, newProduct])
    );

    alert("Product Added Successfully!");

    // Product page par bhejo
    navigate("/Product");
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-5">
      <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-xl p-8">

        <h1 className="text-3xl font-bold text-center mb-8">
          Add Product
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Product Name */}
          <div>
            <label className="block mb-2 font-medium">
              Product Name
            </label>

            <input
              type="text"
              name="name"
              value={product.name}
              onChange={handleChange}
              placeholder="Enter Product Name"
              className="w-full border border-gray-300 rounded-lg px-4 py-3"
              required
            />
          </div>

          {/* Price */}
          <div>
            <label className="block mb-2 font-medium">
              Product Price
            </label>

            <input
              type="number"
              name="price"
              value={product.price}
              onChange={handleChange}
              placeholder="Enter Product Price"
              className="w-full border border-gray-300 rounded-lg px-4 py-3"
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="block mb-2 font-medium">
              Category
            </label>

            <select
              name="category"
              value={product.category}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-3"
              required
            >
              <option value="">Select Category</option>
              <option value="Ring">Ring</option>
              <option value="Necklace">Necklace</option>
              <option value="Earrings">Earrings</option>
              <option value="Bracelet">Bracelet</option>
            </select>
          </div>

          {/* Image */}
          <div>
            <label className="block mb-2 font-medium">
              Product Image URL
            </label>

            <input
              type="text"
              name="image"
              value={product.image}
              onChange={handleChange}
              placeholder="Paste Image URL"
              className="w-full border border-gray-300 rounded-lg px-4 py-3"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block mb-2 font-medium">
              Description
            </label>

            <textarea
              name="description"
              value={product.description}
              onChange={handleChange}
              placeholder="Enter Product Description"
              rows="4"
              className="w-full border border-gray-300 rounded-lg px-4 py-3"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-lg text-lg hover:bg-gray-800"
          >
            Add Product
          </button>

        </form>
      </div>
    </div>
  );
};

export default AddProduct;