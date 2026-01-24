import { registerSchema, type RegisterFormData } from "../schemas/registerSchema";
import  useForm  from "../hooks/useForm";

const initialRegister: RegisterFormData = { name: "", email: "", password: "", confirmPassword: "" };

const RegisterForm = () => {
  const { formData, errors, success, handleChange, handleSubmit } = useForm(registerSchema, initialRegister);

  const onSubmit = async (data: RegisterFormData) => {
    await fetch("/api/register", { method: "POST", body: JSON.stringify(data) });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <form onSubmit={(e) => { e.preventDefault(); handleSubmit(onSubmit); }}
      className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg">
        <h2 className="text-3xl font-bold text-gray-700 mb-6 text-center">
          Register
        </h2>

        {success && (
          <div className="mb-6 p-4 bg-green-100 text-green-800 rounded-lg text-center font-medium shadow-sm transition-all">
            Registration Successful ✅
          </div>
          
        )}

        <div className="space-y-5">
          {/* Name */}
          <div className="flex flex-col">
            <label className="text-gray-700 font-medium mb-1">Name</label>
            <input
              type="text"
              placeholder="Your Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                errors.name
                  ? "border-red-500 focus:ring-red-300"
                  : "border-gray-300 focus:ring-green-400"
              }`}
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name[0]}</p>}
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <label className="text-gray-700 font-medium mb-1">Email</label>
            <input
              type="email"
              placeholder="Your Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                errors.email
                  ? "border-red-500 focus:ring-red-300"
                  : "border-gray-300 focus:ring-green-400"
              }`}
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email[0]}</p>}
          </div>

          {/* Password */}
          <div className="flex flex-col">
            <label className="text-gray-700 font-medium mb-1">Password</label>
            <input
              type="password"
              placeholder="Your Password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={`px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                errors.password
                  ? "border-red-500 focus:ring-red-300"
                  : "border-gray-300 focus:ring-green-400"
              }`}
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password[0]}</p>}
          </div>
          <div className="flex flex-col">
            <label className="text-gray-700 font-medium mb-1">Confirm Password</label>
            <input
              type="Password"
              placeholder="Your Password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className={`px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                errors.confirmPassword
                  ? "border-red-500 focus:ring-red-300"
                  : "border-gray-300 focus:ring-green-400"
              }`}
            />
            {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword[0]}</p>}
          </div>
        </div>

        <div className="mt-8">
          <button
            type="submit"
            className="w-full py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl shadow-lg transition-colors"
          >
            Register
          </button>
        </div>
        
      </form>
      
    </div>
  );
};

export default RegisterForm;
