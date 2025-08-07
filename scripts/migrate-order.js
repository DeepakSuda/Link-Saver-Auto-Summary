const { MongoClient } = require('mongodb')

async function migrateOrder() {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/bookmarks'
    const client = new MongoClient(uri)

    try {
        await client.connect()
        console.log('Connected to MongoDB')

        const db = client.db('bookmarks')
        const bookmarksCollection = db.collection('bookmarks')


        const bookmarks = await bookmarksCollection
            .find({})
            .sort({ userId: 1, createdAt: 1 })
            .toArray()

        console.log(`Found ${bookmarks.length} bookmarks to migrate`)

        let currentUserId = null
        let orderCounter = 0

        for (const bookmark of bookmarks) {

            if (bookmark.userId !== currentUserId) {
                currentUserId = bookmark.userId
                orderCounter = 0
            }


            await bookmarksCollection.updateOne(
                { _id: bookmark._id },
                { $set: { order: orderCounter } }
            )

            orderCounter++
        }

        console.log('Migration completed successfully!')
    } catch (error) {
        console.error('Migration failed:', error)
    } finally {
        await client.close()
    }
}

migrateOrder() 