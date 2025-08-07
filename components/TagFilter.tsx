import React from 'react'
import { Bookmark } from '@/types'

interface TagFilterProps {
    bookmarks: Bookmark[]
    selectedTag: string | null
    onTagSelect: (tag: string | null) => void
}

export default function TagFilter({ bookmarks, selectedTag, onTagSelect }: TagFilterProps) {
    const allTags = Array.from(
        new Set(bookmarks.flatMap(bookmark => bookmark.tags))
    ).sort()

    if (allTags.length === 0) {
        return null
    }

    return (
        <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Filter by tags
            </h3>
            <div className="flex flex-wrap gap-2">
                <button
                    onClick={() => onTagSelect(null)}
                    className={`px-3 py-1 text-sm rounded-full transition-colors ${selectedTag === null
                            ? 'bg-primary-600 text-white'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                        }`}
                >
                    All
                </button>
                {allTags.map((tag) => (
                    <button
                        key={tag}
                        onClick={() => onTagSelect(tag)}
                        className={`px-3 py-1 text-sm rounded-full transition-colors ${selectedTag === tag
                                ? 'bg-primary-600 text-white'
                                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                            }`}
                    >
                        {tag}
                    </button>
                ))}
            </div>
        </div>
    )
} 