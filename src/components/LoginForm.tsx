import { loginSchema, type LoginFormData } from "../schemas/loginSchema";
import useForm from "../hooks/useForm";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const initialState: LoginFormData = { email: "", password: "" };

export default function LoginForm() {
  const { formData, errors, submitError, success, loading, handleChange, handleSubmit } =
    useForm(loginSchema, initialState);

  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data: LoginFormData) => {
    await login(data.email, data.password); 
    alert("Login successful!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4 font-sans">
      <form
        onSubmit={(e) => { e.preventDefault(); handleSubmit(onSubmit); }}
        className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl space-y-5 border border-gray-100"
      >
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800">Welcome Back</h2>
          <p className="text-gray-500 mt-2">Enter your details to login</p>
        </div>

        {/* Server Error */}
        {submitError && (
          <div className="p-3 bg-red-100 border-l-4 border-red-500 text-red-700 text-sm rounded">
            {submitError}
          </div>
        )}

        {/* Email */}
        <div className="space-y-1">
          <label className="text-sm font-semibold text-gray-600">Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="example@mail.com"
            value={formData.email}
            onChange={handleChange}
            className={`w-full p-3 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
              errors.email ? "border-red-500 focus:ring-red-200" : "border-gray-200 focus:ring-blue-500"
            }`}
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
        </div>

        {/* Password */}
        <div className="space-y-1">
          <label className="text-sm font-semibold text-gray-600">Password</label>
          <input
            type="password"
            name="password"
            placeholder="••••••••"
            value={formData.password}
            onChange={handleChange}
            className={`w-full p-3 border rounded-xl focus:outline-none focus:ring-2 transition-all ${
              errors.password ? "border-red-500 focus:ring-red-200" : "border-gray-200 focus:ring-blue-500"
            }`}
          />
          {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading || success}
          className={`w-full py-3 rounded-xl font-bold text-white transition-all transform active:scale-95 shadow-md ${
            loading ? "bg-gray-400 cursor-wait" : "bg-blue-600 hover:bg-blue-700 hover:shadow-lg"
          }`}
        >
          {loading ? (
            <span className="flex items-center justify-center">
               <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Logging in...
            </span>
          ) : "Login"}
        </button>

        {/* Sign Up Link */}
        <p className="text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <button
            type="button"
            className="text-blue-600 font-bold hover:underline"
            onClick={() => navigate("/register")}
          >
            Sign Up
          </button>
        </p>
      </form>
    </div>
  );
}