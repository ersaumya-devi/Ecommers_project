import React, { useEffect, useState } from "react";
import { FaHeart, FaStar, FaShoppingCart } from "react-icons/fa";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const staticProducts = [
  {
    id: 1,
    name: "Gold Ring",
    price: "$150.00",
    image: "../Images/ring1.jpg",
    badge: "New",
    rating: 5,
  },
  {
    id: 2,
    name: "Diamond Ring",
    price: "$220.00",
    image: "../Images/ring3.jpg",
    badge: "Sale",
    rating: 4,
  },
  {
    id: 3,
    name: "Silver Bracelet",
    price: "$180.00",
    image: "../Images/bresslet1.jpg",
    badge: "New",
    rating: 5,
  },
  {
    id: 4,
    name: "Pearl Necklace",
    price: "$260.00",
    image: "../Images/neckless1.jpg",
    badge: "Sale",
    rating: 5,
  },
  {
    id: 5,
    name: "Stud Earrings",
    price: "$120.00",
    image: "../Images/yearings1.jpg",
    badge: "New",
    rating: 4,
  },
  {
    id: 6,
    name: "Pearl Necklace",
    price: "$260.00",
    image: "../Images/neckless2.jpg",
    badge: "New",
    rating: 5,
  },
  {
    id: 7,
    name: "Ring",
    price: "$260.00",
    image: "../Images/ring2.jpg",
    badge: "New",
    rating: 5,
  },
  {
    id: 8,
    name: "Earrings",
    price: "$260.00",
    image: "../Images/yearings4.jpg",
    badge: "New",
    rating: 5,
  },
  {
    id: 9,
    name: "Earrings",
    price: "$260.00",
    image: "../Images/yearing3.jpg",
    badge: "New",
    rating: 5,
  },
  {
    id: 10,
    name: "Pearl Necklace",
    price: "$260.00",
    image: "/Images/necklace1.jpg",
    badge: "Sale",
    rating: 5,
  },
];

const Product = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);

  // Products Load
  useEffect(() => {
    const savedProducts =
      JSON.parse(localStorage.getItem("products")) || [];

    const allProducts = [
      ...staticProducts,
      ...savedProducts.map((item) => ({
        ...item,
        price: `₹${item.price}`,
        badge: "New",
        rating: 5,
      })),
    ];

    setProducts(allProducts);
  }, []);

  // Delete Product Function
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    // LocalStorage se products get karo
    const savedProducts =
      JSON.parse(localStorage.getItem("products")) || [];

    // Product delete karo
    const updatedProducts = savedProducts.filter(
      (item) => String(item.id) !== String(id)
    );

    // Updated products LocalStorage me save karo
    localStorage.setItem(
      "products",
      JSON.stringify(updatedProducts)
    );

    // UI update karo
    setProducts((prevProducts) =>
      prevProducts.filter(
        (item) => String(item.id) !== String(id)
      )
    );

    alert("Product Deleted Successfully!");
  };



 const handleAddToCart = (product) => {
  const cart =
    JSON.parse(localStorage.getItem("cart")) || [];

  // Check product already cart me hai
  const existingProduct = cart.find(
    (item) => String(item.id) === String(product.id)
  );

  if (existingProduct) {
    alert("Product is already in cart!");
    return;
  }

  // Product add
  const updatedCart = [...cart, product];

  // LocalStorage me save
  localStorage.setItem(
    "cart",
    JSON.stringify(updatedCart)
  );

  // Navbar count update
  window.dispatchEvent(new Event("cartUpdated"));

  alert("Product Added to Cart!");
};

  return (
    <motion.footer
      initial={{ y: 120, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.9,
        ease: "easeOut",
      }}
      viewport={{ once: true, amount: 0.2 }}
      className="bg-white pt-10 pb-8"
    >
      <section className="max-w-7xl mx-auto px-5 py-5">

        {/* Heading */}
        <h1 className="text-4xl font-bold text-center">
          Featured Products
        </h1>

        <p className="text-center text-gray-500 mt-3">
          Discover our latest luxury jewelry collection
        </p>

        {/* Category */}
        <div className="flex justify-center gap-10 mt-8 text-lg font-medium">
          <button className="text-yellow-600 border-b-2 border-yellow-600 pb-1">
            Rings
          </button>

          <button className="hover:text-yellow-600">
            Bracelets
          </button>

          <button className="hover:text-yellow-600">
            Earrings
          </button>

          <button className="hover:text-yellow-600">
            Necklaces
          </button>
        </div>

        {/* Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mt-12">

          {products.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl duration-500"
            >
              {/* Product Image */}
              <div className="relative overflow-hidden">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-72 object-cover group-hover:scale-110 duration-500"
                />

                {/* Badge */}
                <span className="absolute top-4 left-4 bg-yellow-500 text-white text-xs px-3 py-1 rounded-full">
                  {item.badge}
                </span>

                {/* Wishlist */}
                <button className="absolute top-4 right-4 bg-white w-10 h-10 rounded-full flex items-center justify-center shadow-md hover:bg-red-500 hover:text-white duration-300">
                  <FaHeart />
                </button>

              </div>

              {/* Product Content */}
              <div className="p-5">

                {/* Rating */}
                <div className="flex text-yellow-400 mb-2">
                  {[...Array(item.rating)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>

                {/* Product Name */}
                <h2 className="text-lg font-semibold">
                  {item.name}
                </h2>

                {/* Product Price */}
                <p className="text-yellow-600 text-xl font-bold mt-2">
                  {item.price}
                </p>

                {/* Description */}
                {item.description && (
                  <p className="text-gray-500 text-sm mt-2 line-clamp-2">
                    {item.description}
                  </p>
                )}

                {/* Buttons */}


                {/* Cart */}
                  <button onClick={() => handleAddToCart(item)}
                  className=" w-full mt-3 bg-black text-white py-3 rounded-xl
                   hover:bg-yellow-500 hover:text-black duration-300 flex items-center justify-center gap-2">
                    <FaShoppingCart />
                   Add to Cart
                  </button>
                <div className="flex gap-2 mt-5">

                  

                  {/* Edit */}
                  <button
                    onClick={() =>
                      navigate(`/admin/edit-product/${item.id}`)
                    }
                    className="flex-1 bg-yellow-500 text-black py-3 rounded-xl hover:bg-yellow-600 duration-300"
                  >
                    Edit
                  </button>

                  {/* Delete */}
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="flex-1 bg-red-500 text-white py-3 rounded-xl hover:bg-red-600 duration-300"
                  >
                    Delete
                  </button>

                </div>

              </div>
            </div>
          ))}

        </div>
      </section>
    </motion.footer>
  );
};

export default Product;