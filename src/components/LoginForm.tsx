import { loginSchema, type LoginFormData } from "../schemas/loginSchema";
import useForm from "../hooks/useForm";

const initialLogin: LoginFormData = { email: "", password: "" };

const LoginForm = () => {
  const { formData, errors, success, handleChange, handleSubmit } = useForm(loginSchema, initialLogin);

  const onSubmit = async (data: LoginFormData) => {
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Invalid credentials");
    } catch (err: any) {
      throw new Error(err.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <form
        onSubmit={(e) => { e.preventDefault(); handleSubmit(onSubmit); }}
        className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md"
      >
        <h2 className="text-3xl font-bold text-gray-700 mb-6 text-center">Login</h2>

        {success && (
          <div className="mb-6 p-4 bg-green-100 text-green-800 rounded-lg text-center font-medium shadow-sm transition-all">
            Login Successful ✅
          </div>
        )}

        {errors.general && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-center font-medium">
            {errors.general[0]}
          </div>
        )}

        {/* رسم الحقول ديناميكياً */}
        {Object.keys(formData).map((key) => (
          <div className="flex flex-col mb-5" key={key}>
            <label className="text-gray-700 font-medium mb-1 capitalize">{key}</label>
            <input
              type={key === "password" ? "password" : "text"}
              name={key}
              value={formData[key as keyof LoginFormData]}
              onChange={handleChange}
              placeholder={`Enter your ${key}`}
              className={`px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                errors[key as keyof LoginFormData]
                  ? "border-red-500 focus:ring-red-300"
                  : "border-gray-300 focus:ring-blue-400"
              }`}
            />
            {errors[key as keyof LoginFormData] && (
              <p className="text-red-500 text-sm mt-1">
                {errors[key as keyof LoginFormData]?.[0]}
              </p>
            )}
          </div>
        ))}

        <button
          type="submit"
          className="w-full py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-xl shadow-lg transition-colors"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default LoginForm;
