import { useForm } from "react-hook-form";
import type Product from "../../interfaces/ProductInterface";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";

const EditProduct = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<Product>();
  const { id } = useParams();
  useEffect(() => {
    fetch(`http://localhost:3000/products/${id}`)
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        reset(data);
      });
  }, [id]);

  const navigate = useNavigate();
  const onValid = async (data: Product) => {
    try {
      const respon = await axios.put(
        `http://localhost:3000/products/${id}`,
        data,
      );
      navigate("/products");
    } catch (error) {
      console.log(error);
    }
  };
  const onError = (err: any) => {
    console.log(err);
  };
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center mb-8">Edit Product</h1>

        <form className="space-y-5" onSubmit={handleSubmit(onValid, onError)}>
          {/* Product Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Name
            </label>
            <input
              type="text"
              placeholder="Sony WH-1000XM5"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
              {...register("name", {
                required: "Trường ngày không được bỏ trống",
                validate: (productName) => {
                  return productName.length >= 7 || "Tên phải có 7 ký tự";
                },
              })}
            />
            {errors.name && (
              <div className="text-red-500 text-sm">{errors.name.message}</div>
            )}
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <select
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
              {...register("category", {
                required: "Trường ngày không được bỏ trống",
              })}
            >
              <option value="">Select category</option>
              <option value="Electronics">Electronics</option>
              <option value="Fashion">Fashion</option>
              <option value="Books">Books</option>
              <option value="Home">Home</option>
            </select>
          </div>

          {/* Offer Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Offer Price
            </label>
            <input
              type="number"
              placeholder="1499"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
              {...register("offerPrice", {
                required: "Trường ngày không được bỏ trống",
              })}
            />
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Image URL
            </label>
            <input
              type="text"
              placeholder="https://images.unsplash.com/..."
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
              {...register("image", {
                required: "Trường ngày không được bỏ trống",
              })}
            />
          </div>

          {/* Image Preview */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Image Preview
            </label>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="reset"
              className="px-5 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
            >
              Reset
            </button>

            <button
              type="submit"
              className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Save changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProduct;
