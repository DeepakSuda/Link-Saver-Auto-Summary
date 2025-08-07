import React, { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Bookmark } from '@/types'
import Header from './Header'
import BookmarkForm from './BookmarkForm'
import SortableBookmarkCard from './SortableBookmarkCard'
import TagFilter from './TagFilter'
import toast from 'react-hot-toast'
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragEndEvent,
} from '@dnd-kit/core'
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    rectSortingStrategy,
} from '@dnd-kit/sortable'

export default function Dashboard() {
    const { token } = useAuth()
    const [bookmarks, setBookmarks] = useState<Bookmark[]>([])
    const [loading, setLoading] = useState(true)
    const [selectedTag, setSelectedTag] = useState<string | null>(null)

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    )

    const fetchBookmarks = async (tag?: string) => {
        try {
            const url = tag ? `/api/v1/bookmarks?tag=${encodeURIComponent(tag)}` : '/api/v1/bookmarks'
            const response = await fetch(url, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            })

            const data = await response.json()

            if (data.success) {
                setBookmarks(data.data)
            } else {
                toast.error('Failed to fetch bookmarks')
            }
        } catch (error) {
            console.error('Fetch bookmarks error:', error)
            toast.error('An error occurred while fetching bookmarks')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchBookmarks(selectedTag || undefined)
    }, [selectedTag, token])

    const handleBookmarkAdded = (newBookmark: Bookmark) => {
        setBookmarks(prev => [newBookmark, ...prev])
    }

    const handleBookmarkDeleted = (id: string) => {
        setBookmarks(prev => prev.filter(bookmark => bookmark._id !== id))
    }

    const handleDragEnd = async (event: DragEndEvent) => {
        const { active, over } = event

        if (active.id !== over?.id && over) {
            const oldIndex = bookmarks.findIndex(bookmark => bookmark._id === active.id)
            const newIndex = bookmarks.findIndex(bookmark => bookmark._id === over.id)

            if (oldIndex !== -1 && newIndex !== -1) {
                const newBookmarks = arrayMove(bookmarks, oldIndex, newIndex)
                setBookmarks(newBookmarks)

                // Send the new order to the server
                try {
                    const response = await fetch('/api/v1/bookmarks/reorder', {
                        method: 'PUT',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${token}`
                        },
                        body: JSON.stringify({
                            bookmarkIds: newBookmarks.map(bookmark => bookmark._id)
                        })
                    })

                    const data = await response.json()
                    if (!data.success) {
                        toast.error('Failed to save bookmark order')
                        // Revert to original order
                        fetchBookmarks(selectedTag || undefined)
                    }
                } catch (error) {
                    console.error('Reorder error:', error)
                    toast.error('Failed to save bookmark order')
                    // Revert to original order
                    fetchBookmarks(selectedTag || undefined)
                }
            }
        }
    }

    const filteredBookmarks = selectedTag
        ? bookmarks.filter(bookmark => bookmark.tags.includes(selectedTag))
        : bookmarks

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <Header />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-1">
                        <BookmarkForm onBookmarkAdded={handleBookmarkAdded} />
                    </div>

                    <div className="lg:col-span-2">
                        <TagFilter
                            bookmarks={bookmarks}
                            selectedTag={selectedTag}
                            onTagSelect={setSelectedTag}
                        />

                        {loading ? (
                            <div className="flex justify-center py-12">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                            </div>
                        ) : filteredBookmarks.length === 0 ? (
                            <div className="text-center py-12">
                                <p className="text-gray-500 dark:text-gray-400">
                                    {selectedTag ? `No bookmarks found with tag "${selectedTag}"` : 'No bookmarks yet. Add your first bookmark!'}
                                </p>
                            </div>
                        ) : (
                            <DndContext
                                sensors={sensors}
                                collisionDetection={closestCenter}
                                onDragEnd={handleDragEnd}
                            >
                                <SortableContext
                                    items={filteredBookmarks.map(bookmark => bookmark._id!)}
                                    strategy={rectSortingStrategy}
                                >
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {filteredBookmarks.map((bookmark) => (
                                            <SortableBookmarkCard
                                                key={bookmark._id}
                                                bookmark={bookmark}
                                                onDelete={handleBookmarkDeleted}
                                            />
                                        ))}
                                    </div>
                                </SortableContext>
                            </DndContext>
                        )}
                    </div>
                </div>
            </main>
        </div>
    )
} 