import { useState } from "react"
import { registerSchema } from "../schemas/registerSchema";
import type { RegisterFormData } from "../schemas/registerSchema";

const RegisterForm=()=>{
    const[formData,setFormData]=useState<RegisterFormData>({
        name:"",
        email:"",
        password:"",
    });

    const [error, setError] = useState<
    Partial<Record<keyof RegisterFormData, string[]>>
    >({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData(prev => ({ ...prev, [name]: value }));
    setError(prev => ({ ...prev, [name]: undefined }));
    };


    const handleSubmit=(e:React.FormEvent)=>{
        e.preventDefault();
        const result=registerSchema.safeParse(formData);
        if(!result.success){
            setError(result.error.flatten().fieldErrors);
            return;
        }
        console.log("Form valid ✅", result.data);

    }

    return(
        <form onSubmit={handleSubmit}>
            <div>
                <input
                type="text"
                placeholder="Type your name"
                value={formData.name}
                name="name"
                onChange={handleChange}/>
                {error.name && <small>{error.name}</small>}
            </div>
            <div>
                <input
                type="email"
                placeholder="Type your email"
                value={formData.email}
                name="email"
                onChange={handleChange}/>
                {error.email && <small>{error.email}</small>}
            </div>
            <div>
                <input
                type="password"
                name="password"
                placeholder="password..."
                value={formData.password}
                onChange={handleChange}
                />
                {error.password && <small className="error">{error.password}</small>}
            </div>

            <button type="submit">Register</button>

        </form>
    )
}

export default RegisterForm;