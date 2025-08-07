import React, { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import toast from 'react-hot-toast'

interface AuthFormProps {
    mode: 'login' | 'register'
}

export default function AuthForm({ mode }: AuthFormProps) {
    const { login, register } = useAuth()
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        name: ''
    })
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        try {
            let success = false

            if (mode === 'login') {
                success = await login(formData.email, formData.password)
            } else {
                success = await register(formData.email, formData.password, formData.name)
            }

            if (success) {
                toast.success(mode === 'login' ? 'Logged in successfully!' : 'Registered successfully!')
            } else {
                toast.error(mode === 'login' ? 'Invalid credentials' : 'Registration failed')
            }
        } catch (error) {
            toast.error('An error occurred')
        } finally {
            setLoading(false)
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    return (
        <div className="w-full">
            <div className="w-full space-y-4">
                <div>
                    <h2 className="text-center text-xl font-bold text-gray-900 dark:text-white">
                        {mode === 'login' ? 'Sign in to your account' : 'Create your account'}
                    </h2>
                </div>

                <form className="space-y-3" onSubmit={handleSubmit}>
                    <div className="space-y-3">
                        {mode === 'register' && (
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Name
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="input-field mt-1"
                                    placeholder="Your name"
                                />
                            </div>
                        )}

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Email address
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="input-field mt-1"
                                placeholder="Enter your email"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Password
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                value={formData.password}
                                onChange={handleChange}
                                className="input-field mt-1"
                                placeholder="Enter your password"
                            />
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full flex justify-center py-2.5"
                        >
                            {loading ? (
                                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                            ) : (
                                mode === 'login' ? 'Sign in' : 'Sign up'
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
} 