export interface User {
    _id?: string
    email: string
    password: string
    name?: string
    createdAt: Date
    updatedAt: Date
}

export interface Bookmark {
    _id?: string
    userId: string
    url: string
    title: string
    favicon?: string
    summary?: string
    tags: string[]
    order?: number
    createdAt: Date
    updatedAt: Date
}

export interface AuthResponse {
    success: boolean
    message: string
    token?: string
    user?: Omit<User, 'password'>
}

export interface ApiResponse<T = any> {
    success: boolean
    data?: T
    message?: string
    error?: string
} 