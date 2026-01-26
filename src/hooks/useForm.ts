import { useState } from "react";
import { type ZodType } from "zod";

export default function useForm<T>(schema: ZodType<T>, initialState: T) {
  const [formData, setFormData] = useState<T>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
    setSubmitError(null);
    setSuccess(false);
  };

  const handleSubmit = async (callback: (data: T) => Promise<void>) => {
    setLoading(true);
    setSubmitError(null);
    setSuccess(false);

    const result = schema.safeParse(formData);

    if (!result.success) {
      const fieldErrors: any = {};
      result.error.issues.forEach((err) => {
        fieldErrors[err.path[0]] = err.message;
      });
      setErrors(fieldErrors);
      setLoading(false);
      return;
    }

    setErrors({});
    try {
      await callback(result.data);
      setSuccess(true);
    } catch (err: any) {
      setSubmitError(err.message || String(err));
      setSuccess(false);
    } finally {
      setLoading(false); // ضمان توقف التحميل
    }
  };

  return {
    formData,
    errors,
    success,
    setSuccess,
    loading,
    submitError,
    handleChange,
    handleSubmit,
    setFormData,
    setErrors,
  };
}