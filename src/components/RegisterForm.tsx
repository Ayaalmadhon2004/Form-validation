import { useState } from "react";
import { registerSchema } from "../schemas/registerSchema";
import type { RegisterFormData } from "../schemas/registerSchema";
import { set } from "zod";

const RegisterForm = () => {
  const initialFormState:RegisterFormData={
    name:"",
    email:"",
    password:"",
  }

  const [error, setError] = useState<Partial<Record<keyof RegisterFormData, string[]>>>({});
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState<RegisterFormData>(initialFormState);


  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError(prev => ({ ...prev, [name]: undefined }));
    setSuccess(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = registerSchema.safeParse(formData);

    if (!result.success) {
      setError(result.error.flatten().fieldErrors);
      setSuccess(false);
      return;
    }

    console.log("Form valid ✅", result.data);
    setError({});
    setSuccess(true);
    setFormData(initialFormState);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <form onSubmit={handleSubmit} className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg">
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
                error.name
                  ? "border-red-500 focus:ring-red-300"
                  : "border-gray-300 focus:ring-green-400"
              }`}
            />
            {error.name && <p className="text-red-500 text-sm mt-1">{error.name[0]}</p>}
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
                error.email
                  ? "border-red-500 focus:ring-red-300"
                  : "border-gray-300 focus:ring-green-400"
              }`}
            />
            {error.email && <p className="text-red-500 text-sm mt-1">{error.email[0]}</p>}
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
                error.password
                  ? "border-red-500 focus:ring-red-300"
                  : "border-gray-300 focus:ring-green-400"
              }`}
            />
            {error.password && <p className="text-red-500 text-sm mt-1">{error.password[0]}</p>}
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
