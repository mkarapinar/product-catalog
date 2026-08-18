"use client";

import { useEffect, useState } from "react";

// Product type definition
interface Product {
  id: number;
  name: string;
  sku: string;
  price: number;
  stockQuantity: number;
  category: string;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Fetch product data from Spring Boot REST API on component mount
  useEffect(() => {
    fetch("http://localhost:8080/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching product data:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="p-10 text-center text-xl font-semibold">Loading data...</div>;
  }

  return (
    <main className="p-10 min-h-screen bg-gray-50 text-gray-900">
      <h1 className="text-3xl font-bold mb-8 text-center text-blue-600">
        Product Catalog & Stock Management
      </h1>

      <div className="max-w-5xl mx-auto overflow-x-auto">
        <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden border border-gray-200">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="py-3 px-6 text-left">SKU</th>
              <th className="py-3 px-6 text-left">Product Name</th>
              <th className="py-3 px-6 text-left">Category</th>
              <th className="py-3 px-6 text-left">Price</th>
              <th className="py-3 px-6 text-left">Stock Status</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b hover:bg-gray-100 transition-colors">
                <td className="py-3 px-6 font-semibold">{product.sku}</td>
                <td className="py-3 px-6">{product.name}</td>
                <td className="py-3 px-6">{product.category}</td>
                <td className="py-3 px-6 font-medium">${product.price}</td>
                <td className="py-3 px-6">
                  {/* Display red badge if stock <= 5, otherwise display green */}
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-bold ${
                      product.stockQuantity <= 5
                        ? "bg-red-100 text-red-600"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {product.stockQuantity} Units
                  </span>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan={5} className="py-6 text-center text-gray-500">
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}