import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'
import { verifyToken } from '@/lib/auth'
import { ApiResponse } from '@/types'
import { ObjectId } from 'mongodb'

export async function PUT(request: NextRequest) {
    try {
        const authHeader = request.headers.get('authorization')
        if (!authHeader?.startsWith('Bearer ')) {
            return NextResponse.json<ApiResponse>({
                success: false,
                message: 'Unauthorized'
            }, { status: 401 })
        }

        const token = authHeader.substring(7)
        const decoded = verifyToken(token)
        if (!decoded) {
            return NextResponse.json<ApiResponse>({
                success: false,
                message: 'Invalid token'
            }, { status: 401 })
        }

        const { bookmarkIds } = await request.json()

        if (!Array.isArray(bookmarkIds)) {
            return NextResponse.json<ApiResponse>({
                success: false,
                message: 'Invalid bookmark IDs array'
            }, { status: 400 })
        }

        const client = await clientPromise
        const db = client.db('bookmarks')
        const bookmarksCollection = db.collection('bookmarks')

        // Update the order for each bookmark
        const updateOperations = bookmarkIds.map((id: string, index: number) => ({
            updateOne: {
                filter: {
                    _id: new ObjectId(id),
                    userId: decoded.userId
                },
                update: {
                    $set: {
                        order: index,
                        updatedAt: new Date()
                    }
                }
            }
        }))

        const result = await bookmarksCollection.bulkWrite(updateOperations)

        if (result.matchedCount === 0) {
            return NextResponse.json<ApiResponse>({
                success: false,
                message: 'No bookmarks found to reorder'
            }, { status: 404 })
        }

        return NextResponse.json<ApiResponse>({
            success: true,
            message: 'Bookmarks reordered successfully'
        })

    } catch (error) {
        console.error('Reorder bookmarks error:', error)
        return NextResponse.json<ApiResponse>({
            success: false,
            message: 'Internal server error'
        }, { status: 500 })
    }
} 