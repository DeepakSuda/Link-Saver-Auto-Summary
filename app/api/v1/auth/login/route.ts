import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'
import { comparePassword, generateToken } from '@/lib/auth'
import { AuthResponse, User } from '@/types' // Ensure User is imported
import { Document } from 'mongodb'

export async function POST(request: NextRequest) {
    try {
        const { email, password } = await request.json()

        if (!email || !password) {
            return NextResponse.json<AuthResponse>({
                success: false,
                message: 'Email and password are required'
            }, { status: 400 })
        }

        const client = await clientPromise
        const db = client.db('bookmarks')
        const usersCollection = db.collection('users')

        const user = await usersCollection.findOne({ email }) as User | null
        if (!user) {
            return NextResponse.json<AuthResponse>({
                success: false,
                message: 'Invalid credentials'
            }, { status: 401 })
        }

        const isValidPassword = await comparePassword(password, user.password)
        if (!isValidPassword) {
            return NextResponse.json<AuthResponse>({
                success: false,
                message: 'Invalid credentials'
            }, { status: 401 })
        }

        const token = generateToken(user)

        // Create a safe user object without password
        const { password: _, ...safeUser } = user

        return NextResponse.json<AuthResponse>({
            success: true,
            message: 'Login successful',
            token,
            user: safeUser // No password field here
        })

    } catch (error) {
        console.error('Login error:', error)
        return NextResponse.json<AuthResponse>({
            success: false,
            message: 'Internal server error'
        }, { status: 500 })
    }
}
