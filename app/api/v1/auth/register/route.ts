import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'
import { hashPassword, generateToken } from '@/lib/auth'
import { User, AuthResponse } from '@/types'

export async function POST(request: NextRequest) {
    try {
        const { email, password, name } = await request.json()

        if (!email || !password) {
            return NextResponse.json<AuthResponse>({
                success: false,
                message: 'Email and password are required'
            }, { status: 400 })
        }

        const client = await clientPromise
        const db = client.db('bookmarks')
        const usersCollection = db.collection('users')

        const existingUser = await usersCollection.findOne({ email })
        if (existingUser) {
            return NextResponse.json<AuthResponse>({
                success: false,
                message: 'User already exists'
            }, { status: 409 })
        }

        const hashedPassword = await hashPassword(password)
        const now = new Date()

        const newUser: Omit<User, '_id'> = {
            email,
            password: hashedPassword,
            name: name || '',
            createdAt: now,
            updatedAt: now
        }

        const result = await usersCollection.insertOne(newUser)
        const user = { ...newUser, _id: result.insertedId.toString() }
        const token = generateToken(user)

        const { password: _, ...userWithoutPassword } = user

        return NextResponse.json<AuthResponse>({
            success: true,
            message: 'User registered successfully',
            token,
            user: userWithoutPassword
        })


    } catch (error) {
        console.error('Registration error:', error)
        return NextResponse.json<AuthResponse>({
            success: false,
            message: 'Internal server error'
        }, { status: 500 })
    }
} 