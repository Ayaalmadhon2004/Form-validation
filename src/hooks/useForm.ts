import { useState } from "react";
import type { ZodSchema } from "zod";

export default function useForm<T extends Record<string, any>>(
  schema: ZodSchema<T>,
  initialState: T
) {
  const [formData, setFormData] = useState<T>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string[]>>>({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: undefined }));
    setSuccess(false);
  };

  const handleSubmit = async (callback: (data: T) => Promise<void> | void, e?: React.FormEvent) => {
    e?.preventDefault();

    const result = schema.safeParse(formData);

    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
      setSuccess(false);
      return;
    }

    try {
      await callback(result.data);
      setSuccess(true);
      setFormData(initialState);
      setErrors({});
    } catch (err:any) {
      setErrors(prev => ({ ...prev, general: [err.message] }));
      setSuccess(false);
    }
  };

  return { formData, errors, success, handleChange, handleSubmit, setFormData, setErrors };
}
