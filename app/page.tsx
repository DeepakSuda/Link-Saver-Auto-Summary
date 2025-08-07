'use client'

import React, { useState } from 'react'
import { AuthProvider, useAuth } from '@/contexts/AuthContext'
import AuthForm from '@/components/AuthForm'
import Dashboard from '@/components/Dashboard'

function MainContent() {
    const { user, loading } = useAuth()
    const [authMode, setAuthMode] = useState<'login' | 'register'>('login')

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        )
    }

    if (!user) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4 py-8">
                <div className="max-w-md w-full">
                    <div className="text-center mb-4">
                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                            Link Saver + Auto-Summary
                        </h1>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                            Save bookmarks with automatic AI-generated summaries
                        </p>
                    </div>

                    <AuthForm mode={authMode} />

                    <div className="text-center mt-3">
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                            {authMode === 'login' ? "Don't have an account? " : "Already have an account? "}
                            <button
                                onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
                                className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium"
                            >
                                {authMode === 'login' ? 'Sign up' : 'Sign in'}
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        )
    }

    return <Dashboard />
}

export default function HomePage() {
    return (
        <AuthProvider>
            <MainContent />
        </AuthProvider>
    )
} 