import { useEffect, useState } from "react";
import type Product from "../../interfaces/ProductInterface";
import { useNavigate } from "react-router-dom";
const ProductList = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    const getData = async () => {
      try {
        const respon = await fetch("http://localhost:3000/products");
        const data = await respon.json();
        console.log(data);
        setProducts(data);
      } catch (error) {
        console.log(error);
      }
    };
    getData();
  }, []);
  const deleteProduct = async (id: any) => {
    try {
      if (window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này không?")) {
        const respon = await fetch(`http://localhost:3000/products/${id}`, {
          method: "DELETE",
        });
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="flex-1 py-10 flex flex-col">
      <div className="w-full md:p-10 p-4">
        {/* Header Section */}
        <div className="text-center">
          <h1
            className="
                text-3xl md:text-5xl
                font-extrabold
                text-gray-800
                tracking-tight
            "
          >
            Product List
          </h1>
        </div>

        {/* Product Table */}
        <div className="max-w-4xl mx-auto overflow-hidden rounded-xl bg-white border border-gray-200 shadow-sm">
          <table className="w-full table-auto">
            {/* Table Head */}
            <thead className="bg-gray-50 text-gray-900 text-sm text-left">
              <tr>
                <th className="px-4 py-4 font-semibold">Product</th>

                <th className="px-4 py-4 font-semibold">Category</th>

                <th className="px-4 py-4 font-semibold max-sm:hidden">
                  Selling Price
                </th>

                <th className="px-4 py-4 font-semibold text-center">Action</th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="text-sm text-gray-600">
              {/* Product Item 1 */}
              {products.map((product: Product) => (
                <tr
                  className="
            border-t border-gray-200
            hover:bg-gray-50
            transition
        "
                >
                  {/* Product */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-4">
                      <div
                        className="
                        w-16 h-16
                        rounded-lg
                        overflow-hidden
                        border border-gray-200
                        bg-white
                    "
                      >
                        <img
                          src={product.image}
                          alt="Nike Pegasus 41 Shoes"
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="max-sm:hidden">
                        <p className="font-medium text-gray-800">
                          {product.name}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="px-5 py-4">{product.category}</td>

                  {/* Price */}
                  <td className="px-5 py-4 max-sm:hidden font-medium text-gray-700">
                    {product.offerPrice}
                  </td>

                  {/* Action */}
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        className="
                        px-4 py-2
                        rounded-lg
                        bg-yellow-400 hover:bg-yellow-500
                        text-white text-sm font-medium
                        shadow-sm
                        transition
                        active:scale-95
                    "
                        onClick={() => {
                          navigate(`/edit/${product.id}`);
                        }}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="
                        px-4 py-2
                        rounded-lg
                        bg-red-500 hover:bg-red-600
                        text-white text-sm font-medium
                        shadow-sm
                        transition
                        active:scale-95
                    "
                        onClick={() => {
                          deleteProduct(product.id);
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {/* Product Item 2 */}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductList;
