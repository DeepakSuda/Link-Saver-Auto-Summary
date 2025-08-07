import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'
import { verifyToken } from '@/lib/auth'
import { ApiResponse } from '@/types'
import { ObjectId } from 'mongodb'

export async function DELETE(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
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

        const { id } = params

        // Validate ObjectId format
        if (!ObjectId.isValid(id)) {
            return NextResponse.json<ApiResponse>({
                success: false,
                message: 'Invalid bookmark ID format'
            }, { status: 400 })
        }

        const client = await clientPromise
        const db = client.db('bookmarks')
        const bookmarksCollection = db.collection('bookmarks')

        const result = await bookmarksCollection.deleteOne({
            _id: new ObjectId(id),
            userId: decoded.userId
        })

        if (result.deletedCount === 0) {
            return NextResponse.json<ApiResponse>({
                success: false,
                message: 'Bookmark not found'
            }, { status: 404 })
        }

        return NextResponse.json<ApiResponse>({
            success: true,
            message: 'Bookmark deleted successfully'
        })

    } catch (error) {
        console.error('Delete bookmark error:', error)
        return NextResponse.json<ApiResponse>({
            success: false,
            message: 'Internal server error'
        }, { status: 500 })
    }
} 