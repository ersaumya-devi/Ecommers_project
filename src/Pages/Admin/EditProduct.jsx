import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    image: "",
  });

  // Product ka purana data load karo
  useEffect(() => {
    const products =
      JSON.parse(localStorage.getItem("products")) || [];

    const selectedProduct = products.find(
      (item) => String(item.id) === String(id)
    );

    if (selectedProduct) {
      setProduct({
        name: selectedProduct.name || "",
        price: selectedProduct.price || "",
        category: selectedProduct.category || "",
        description: selectedProduct.description || "",
        image: selectedProduct.image || "",
      });
    } else {
      alert("Product not found!");
    }
  }, [id]);

  // Input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Update Product
  const handleUpdate = (e) => {
    e.preventDefault();

    const products =
      JSON.parse(localStorage.getItem("products")) || [];

    const updatedProducts = products.map((item) => {
      if (String(item.id) === String(id)) {
        return {
          ...item,
          ...product,
        };
      }

      return item;
    });

    // Updated data save
    localStorage.setItem(
      "products",
      JSON.stringify(updatedProducts)
    );

    alert("Product Updated Successfully!");

    // Product page par redirect
    navigate("/Product");
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-5">
      <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-xl p-8">

        <h1 className="text-3xl font-bold text-center mb-8">
          Edit Product
        </h1>

        <form onSubmit={handleUpdate} className="space-y-5">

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
              rows="4"
              className="w-full border border-gray-300 rounded-lg px-4 py-3"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-yellow-500 text-black py-3 rounded-lg text-lg font-semibold hover:bg-yellow-600"
          >
            Update Product
          </button>

        </form>
      </div>
    </div>
  );
};

export default EditProduct;