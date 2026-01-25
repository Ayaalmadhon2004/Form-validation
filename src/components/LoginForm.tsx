// src/components/LoginForm.tsx
import { loginSchema, type LoginFormData } from "../schemas/loginSchema";
import useForm from "../hooks/useForm";

const initialState: LoginFormData = { email: "", password: "" };

export default function LoginForm() {
  const { formData, errors, submitError, success, loading, handleChange, handleSubmit } =
    useForm(loginSchema, initialState);

  const onSubmit = async (data: LoginFormData) => {
    await new Promise((resolve, reject) => {
      setTimeout(() => {
        if (data.email === "test@test.com" && data.password === "123456") {
          resolve("Logged in");
        } else {
          reject(new Error("Invalid email or password"));
        }
      }, 1000);
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50 p-4">
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          await handleSubmit(onSubmit);
        }}
        className="w-full max-w-md bg-white p-6 rounded-xl shadow-lg space-y-4 border border-green-200"
      >
        <h2 className="text-2xl font-bold text-center text-green-700 mb-4">Login</h2>

        {/* Email */}
        <div>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        {/* Password */}
        <div>
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-3 border border-green-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-700 transition disabled:opacity-50"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {/* Submit Error */}
        {submitError && <p className="text-red-600 text-center mt-2">{submitError}</p>}

        {/* Success */}
        {success && <p className="text-green-700 text-center mt-2 font-medium">Logged in ✅</p>}

        {/* Sign Up */}
        <p className="text-center text-sm text-green-700 mt-2">
          Don't have an account?{" "}
          <span className="font-semibold cursor-pointer hover:underline">Sign Up</span>
        </p>
      </form>
    </div>
  );
}
