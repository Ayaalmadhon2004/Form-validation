// src/hooks/useForm.ts
import { useState } from "react";
import type { ZodType } from "zod";

export default function useForm<T>(
  schema: ZodType<T>,
  initialState: T
)
{
  const [formData, setFormData] = useState<T>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  type FieldErrors<T> = Partial<Record<keyof T, string>>;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
    setSubmitError(null);
    setSuccess(false);
  };

  const handleSubmit = async (callback: (data: T) => Promise<void>) => {
  setLoading(true);
  setSubmitError(null);

  const result = schema.safeParse(formData);

  if (!result.success) {
    const fieldErrors: FieldErrors<T> = {};
    result.error.issues.forEach((err) => {
      const key = err.path[0] as keyof T;
      fieldErrors[key] = err.message;
    });
    setErrors(fieldErrors);
    setSuccess(false);
    setLoading(false);
    return;
  }

  setErrors({});
  try {
    await callback(result.data);
    setSuccess(true);
  } catch (err:unknown) {
    setSubmitError(String(err));
    setSuccess(false);
  } finally {
    setLoading(false);
  }
};


  return {
    formData,
    errors,
    success,
    loading,
    submitError,
    handleChange,
    handleSubmit,
    setFormData,
    setErrors,
  };
}
