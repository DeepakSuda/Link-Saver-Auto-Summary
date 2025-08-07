import React, { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Bookmark } from '@/types'
import { TrashIcon, ArrowTopRightOnSquareIcon } from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'

interface BookmarkCardProps {
    bookmark: Bookmark
    onDelete: (id: string) => void
}

export default function BookmarkCard({ bookmark, onDelete }: BookmarkCardProps) {
    const { token } = useAuth()
    const [deleting, setDeleting] = useState(false)

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to delete this bookmark?')) {
            return
        }

        setDeleting(true)

        try {
            const response = await fetch(`/api/v1/bookmarks/${bookmark._id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            })

            const data = await response.json()

            if (data.success) {
                onDelete(bookmark._id!)
                toast.success('Bookmark deleted successfully!')
            } else {
                toast.error(data.message || 'Failed to delete bookmark')
            }
        } catch (error) {
            console.error('Delete bookmark error:', error)
            toast.error('An error occurred while deleting the bookmark')
        } finally {
            setDeleting(false)
        }
    }

    const formatDate = (date: Date) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        })
    }

    return (
        <div className="card p-6 pl-12 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-3 flex-1 min-w-0">
                    {bookmark.favicon && (
                        <img
                            src={bookmark.favicon}
                            alt="Favicon"
                            className="w-6 h-6 rounded flex-shrink-0 mt-1"
                            onError={(e) => {
                                e.currentTarget.style.display = 'none'
                            }}
                        />
                    )}
                    <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white break-words">
                            {bookmark.title}
                        </h3>
                        <a
                            href={bookmark.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 break-all"
                        >
                            {bookmark.url}
                        </a>
                    </div>
                </div>

                <div className="flex items-center space-x-2 flex-shrink-0 ml-2">
                    <a
                        href={bookmark.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                        title="Open link"
                    >
                        <ArrowTopRightOnSquareIcon className="h-4 w-4" />
                    </a>
                    <button
                        onClick={handleDelete}
                        disabled={deleting}
                        className="p-2 text-red-400 hover:text-red-600 dark:hover:text-red-300 transition-colors disabled:opacity-50"
                        title="Delete bookmark"
                    >
                        {deleting ? (
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-400"></div>
                        ) : (
                            <TrashIcon className="h-4 w-4" />
                        )}
                    </button>
                </div>
            </div>

            {bookmark.summary && (
                <div className="mb-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400 break-words">
                        {bookmark.summary}
                    </p>
                </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div className="flex flex-wrap gap-2">
                    {bookmark.tags.map((tag, index) => (
                        <span
                            key={index}
                            className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full break-words"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                <span className="text-xs text-gray-500 dark:text-gray-400 flex-shrink-0">
                    {formatDate(bookmark.createdAt)}
                </span>
            </div>
        </div>
    )
} 