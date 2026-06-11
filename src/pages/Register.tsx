import { useForm } from "react-hook-form";
import type Product from "../../interfaces/ProductInterface";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import type User from "../../interfaces/UserInterface";

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<User>();
  const navigate = useNavigate();
  const onValid = async (data: User) => {
    try {
      console.log(data);
      const respon = await axios.post("http://localhost:3000/signup", data);
      alert("Đăng ký tào khoản thành công");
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
        <h1 className="text-3xl font-bold text-center mb-8">
          Đăng ký tài khoản
        </h1>

        <form className="space-y-5" onSubmit={handleSubmit(onValid, onError)}>
          {/* Product Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="Sony WH-1000XM5"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
              {...register("email", {
                required: "Trường ngày không được bỏ trống",
              })}
            />
            {errors.email && (
              <div className="text-red-500 text-sm">{errors.email.message}</div>
            )}
          </div>

          {/* Offer Price */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="1499"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500"
              {...register("password", {
                required: "Trường ngày không được bỏ trống",
              })}
            />
          </div>

          {/* Image URL */}

          {/* Image Preview */}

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
              Đăng ký tài khoản
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
