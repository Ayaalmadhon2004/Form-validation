import { registerSchema, type RegisterFormData } from "../schemas/registerSchema";
import useForm from "../hooks/useForm";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

const initialRegister: RegisterFormData = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const RegisterForm = () => {
  const { formData, errors, success, handleChange, handleSubmit } =
  useForm(registerSchema, initialRegister);
  const { register } = useAuth();
  const navigate = useNavigate();


  // =========================
  // submit handler
  // =========================
  const onSubmit = async (data: RegisterFormData) => {
    try {
      await register(data.name, data.email, data.password);

      console.log("User registered successfully ✅");
    } catch (error: any) {
      console.error("Firebase register error:", error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit(onSubmit); // ⬅️ Zod → Firebase
        }}
        className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg"
      >
        <h2 className="text-3xl font-bold text-gray-700 mb-6 text-center">
          Register
        </h2>

        {success && (
          <div className="mb-6 p-4 bg-green-100 text-green-800 rounded-lg text-center font-medium shadow-sm">
            Registration Successful ✅
          </div>
        )}

        <div className="space-y-5">
          {/* Name */}
          <div className="flex flex-col">
            <label className="text-gray-700 font-medium mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`px-4 py-3 border rounded-lg ${
                errors.name ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name[0]}</p>
            )}
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <label className="text-gray-700 font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`px-4 py-3 border rounded-lg ${
                errors.email ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email[0]}</p>
            )}
          </div>

          {/* Password */}
          <div className="flex flex-col">
            <label className="text-gray-700 font-medium mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={`px-4 py-3 border rounded-lg ${
                errors.password ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password[0]}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div className="flex flex-col">
            <label className="text-gray-700 font-medium mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className={`px-4 py-3 border rounded-lg ${
                errors.confirmPassword ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-sm">
                {errors.confirmPassword[0]}
              </p>
            )}
          </div>
        </div>

        <div className="mt-8">
          <button
            type="submit"
            className="w-full py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl"
          >
            Register
          </button>
        </div>
        <p className="text-center text-sm text-green-700 mt-2">
          have an account?{" "}
          <span className="font-semibold cursor-pointer hover:underline"
          onClick={() => navigate("/login")}>Sign Up</span>
        </p>
      </form>
    </div>
  );
};

export default RegisterForm;
