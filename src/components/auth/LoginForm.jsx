
import { useForm } from 'react-hook-form';
import Field from '../common/Field';
import { useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import axios from 'axios';

export default function LoginForm() {

    const { register, handleSubmit, formState: { errors }, setError } = useForm();
    const { setAuth } = useAuth();
    const navigate = useNavigate()
    const submitForm = async (formData) => {
        try {
            const response = await axios.post(`${import.meta.env.VITE_SERVER_BASE_URL}/auth/login`, formData);
            if (response.status === 200) {
                const { user, token } = response.data;
                if (token) {
                    const authToken = token.token;
                    const refreshToken = token.refreshToken;
                    console.log(authToken);
                    setAuth({ user, authToken, refreshToken })
                    navigate('/');
                }
            }

        } catch (err) {
            console.log(err.message);
            setError("root.random", {
                type: 'random',
                message: `${formData.email} is not found `
            })
        }

    }


    return (
        <form onSubmit={handleSubmit(submitForm)} className="border-b border-[#3F3F3F] pb-10 lg:pb-15">
            <Field label='Email' error={errors.email} >
                <input
                    {...register('email', { required: "Email Id is Required" })}
                    className={`auth-input ${errors.email ? "border-red-500" : "border-gray-200"} `}
                    name="email"
                    placeholder='enter your email'
                    type="email"
                    id="email"
                    autoComplete="email"
                />
            </Field>
            <Field label='Password' error={errors.password} >
                <input
                    {...register('password', {
                        required: "Password  is Required", minLength: {
                            value: 8,
                            message: "Your password must be at least 8 characters "
                        }
                    })}
                    className={`auth-input ${errors.password ? "border-red-500" : "border-gray-200"} `}
                    name="password"
                    type="password"
                    placeholder='enter your password'
                    id="password"
                    autoComplete="current-password"
                />
            </Field>
             <p className=' text-lwsGreen mb-3 ' >{errors?.root?.random?.message}</p>
            <Field>
                <button
                    className="auth-input bg-lwsGreen font-bold text-deepDark transition-all hover:opacity-90"
                    type="submit"
                >
                    Login
                </button>
            </Field>
        </form>
    )
}


