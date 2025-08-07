import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'
import { verifyToken } from '@/lib/auth'
import { generateSummary, extractFavicon, extractTitle } from '@/lib/summary'
import { Bookmark, ApiResponse } from '@/types'

export async function POST(request: NextRequest) {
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

        const { url, tags = [] } = await request.json()

        if (!url) {
            return NextResponse.json<ApiResponse>({
                success: false,
                message: 'URL is required'
            }, { status: 400 })
        }

        const client = await clientPromise
        const db = client.db('bookmarks')
        const bookmarksCollection = db.collection('bookmarks')

        const existingBookmark = await bookmarksCollection.findOne({
            userId: decoded.userId,
            url
        })

        if (existingBookmark) {
            return NextResponse.json<ApiResponse>({
                success: false,
                message: 'Bookmark already exists'
            }, { status: 409 })
        }

        const [title, favicon, summary] = await Promise.all([
            extractTitle(url),
            extractFavicon(url),
            generateSummary(url)
        ])

        const now = new Date()

        // Get the highest order number for this user's bookmarks
        const lastBookmark = await bookmarksCollection
            .findOne(
                { userId: decoded.userId },
                { sort: { order: -1 } }
            )

        const newOrder = (lastBookmark?.order ?? -1) + 1

        const newBookmark: Omit<Bookmark, '_id'> = {
            userId: decoded.userId,
            url,
            title,
            favicon,
            summary,
            tags: Array.isArray(tags) ? tags : [],
            order: newOrder,
            createdAt: now,
            updatedAt: now
        }

        const result = await bookmarksCollection.insertOne(newBookmark)
        const bookmark = { ...newBookmark, _id: result.insertedId.toString() }

        return NextResponse.json<ApiResponse<Bookmark>>({
            success: true,
            data: bookmark,
            message: 'Bookmark created successfully'
        })

    } catch (error) {
        console.error('Create bookmark error:', error)
        return NextResponse.json<ApiResponse>({
            success: false,
            message: 'Internal server error'
        }, { status: 500 })
    }
}

export async function GET(request: NextRequest) {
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

        const { searchParams } = new URL(request.url)
        const tag = searchParams.get('tag')

        const client = await clientPromise
        const db = client.db('bookmarks')
        const bookmarksCollection = db.collection('bookmarks')

        const filter: any = { userId: decoded.userId }
        if (tag) {
            filter.tags = tag
        }

        const bookmarks = await bookmarksCollection
            .find(filter)
            .sort({ order: 1, createdAt: -1 })
            .toArray()

        return NextResponse.json<ApiResponse<Bookmark[]>>({
            success: true,
            data: bookmarks.map(bookmark => ({
                _id: bookmark._id.toString(),
                userId: bookmark.userId,
                url: bookmark.url,
                title: bookmark.title,
                favicon: bookmark.favicon,
                summary: bookmark.summary,
                tags: bookmark.tags,
                order: bookmark.order,
                createdAt: bookmark.createdAt,
                updatedAt: bookmark.updatedAt
            }))
        })

    } catch (error) {
        console.error('Get bookmarks error:', error)
        return NextResponse.json<ApiResponse>({
            success: false,
            message: 'Internal server error'
        }, { status: 500 })
    }
} 