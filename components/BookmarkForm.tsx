import React, { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { Bookmark } from '@/types'
import toast from 'react-hot-toast'

interface BookmarkFormProps {
    onBookmarkAdded: (bookmark: Bookmark) => void
}

export default function BookmarkForm({ onBookmarkAdded }: BookmarkFormProps) {
    const { token } = useAuth()
    const [url, setUrl] = useState('')
    const [tags, setTags] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!url.trim()) {
            toast.error('Please enter a URL')
            return
        }

        setLoading(true)

        try {
            const response = await fetch('/api/v1/bookmarks', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    url: url.trim(),
                    tags: tags.split(',').map(tag => tag.trim()).filter(tag => tag)
                })
            })

            const data = await response.json()

            if (data.success) {
                onBookmarkAdded(data.data)
                setUrl('')
                setTags('')
                toast.success('Bookmark added successfully!')
            } else {
                toast.error(data.message || 'Failed to add bookmark')
            }
        } catch (error) {
            console.error('Add bookmark error:', error)
            toast.error('An error occurred while adding the bookmark')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="card p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Add New Bookmark
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="url" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        URL
                    </label>
                    <input
                        id="url"
                        type="url"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        className="input-field"
                        placeholder="https://example.com"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="tags" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Tags (comma-separated)
                    </label>
                    <input
                        id="tags"
                        type="text"
                        value={tags}
                        onChange={(e) => setTags(e.target.value)}
                        className="input-field"
                        placeholder="work, research, tutorial"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full"
                >
                    {loading ? (
                        <div className="flex items-center justify-center">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Adding bookmark...
                        </div>
                    ) : (
                        'Add Bookmark'
                    )}
                </button>
            </form>
        </div>
    )
} 