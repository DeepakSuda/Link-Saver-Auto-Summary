import React from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Bookmark } from '@/types'
import BookmarkCard from './BookmarkCard'
import { Bars3Icon } from '@heroicons/react/24/outline'

interface SortableBookmarkCardProps {
    bookmark: Bookmark
    onDelete: (id: string) => void
}

export default function SortableBookmarkCard({ bookmark, onDelete }: SortableBookmarkCardProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: bookmark._id! })

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.8 : 1,
        zIndex: isDragging ? 999 : 'auto',
    }

    return (
        <div
            ref={setNodeRef}
            style={style}
            className={`relative ${isDragging ? 'z-50 shadow-lg' : ''}`}
        >
            <div className="absolute left-2 top-2 z-10">
                <button
                    {...attributes}
                    {...listeners}
                    className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors cursor-grab active:cursor-grabbing rounded hover:bg-gray-100 dark:hover:bg-gray-800"
                    title="Drag to reorder"
                >
                    <Bars3Icon className="h-4 w-4" />
                </button>
            </div>
            <BookmarkCard bookmark={bookmark} onDelete={onDelete} />
        </div>
    )
} 