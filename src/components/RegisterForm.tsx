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
  const { 
    formData, 
    errors, 
    success, 
    submitError, 
    handleChange, 
    handleSubmit, 
    loading 
  } = useForm(registerSchema, initialRegister);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data: RegisterFormData) => {
    await register(data.name, data.email, data.password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <form
        onSubmit={(e) => { e.preventDefault(); handleSubmit(onSubmit); }}
        className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg"
      >
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Create Account</h2>

        {/* Server Error Alert (e.g., Email already in use) */}
        {submitError && (
          <div className="mb-4 p-3 bg-red-100 border-l-4 border-red-500 text-red-700 text-sm rounded flex items-center">
            <span className="mr-2">⚠️</span>
            <span>{submitError}</span>
          </div>
        )}

        {/* Success Alert */}
        {success && (
          <div className="mb-4 p-3 bg-green-100 border-l-4 border-green-500 text-green-700 text-sm rounded animate-pulse">
            ✅ Registration successful! Redirecting to login...
          </div>
        )}

        <div className="space-y-5">
          {/* Name Field */}
          <div className="flex flex-col">
            <label className="text-gray-600 font-medium mb-1">Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              className={`px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                errors.name ? "border-red-500 focus:ring-red-200" : "border-gray-300 focus:ring-blue-200"
              }`}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          {/* Email Field */}
          <div className="flex flex-col">
            <label className="text-gray-600 font-medium mb-1">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="example@mail.com"
              value={formData.email}
              onChange={handleChange}
              className={`px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                errors.email ? "border-red-500 focus:ring-red-200" : "border-gray-300 focus:ring-blue-200"
              }`}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          {/* Password Field */}
          <div className="flex flex-col">
            <label className="text-gray-600 font-medium mb-1">Password</label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              className={`px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                errors.password ? "border-red-500 focus:ring-red-200" : "border-gray-300 focus:ring-blue-200"
              }`}
            />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
          </div>

          {/* Confirm Password Field */}
          <div className="flex flex-col">
            <label className="text-gray-600 font-medium mb-1">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={handleChange}
              className={`px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                errors.confirmPassword ? "border-red-500 focus:ring-red-200" : "border-gray-300 focus:ring-blue-200"
              }`}
            />
            {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading || success}
          className={`w-full mt-8 py-3 rounded-xl font-bold text-white transition-all transform active:scale-95 ${
            loading || success ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 shadow-lg"
          }`}
        >
          {loading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </span>
          ) : "Register Now"}
        </button>

        {/* Switch to Login Link */}
        <p className="mt-6 text-center text-gray-600 text-sm">
          Already have an account?{" "}
          <button 
            type="button"
            onClick={() => navigate("/login")}
            className="text-blue-600 font-bold hover:underline focus:outline-none"
          >
            Login here
          </button>
        </p>
      </form>
    </div>
  );
};

export default RegisterForm;