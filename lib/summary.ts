function cleanSummary(summary: string): string {
    // Remove markdown images
    let cleaned = summary.replace(/!\[.*?\]\(.*?\)/g, '');
    // Remove 'More for You' and everything after
    cleaned = cleaned.split('More for You')[0];
    // Remove extra whitespace
    return cleaned.trim();
}

export async function generateSummary(url: string): Promise<string> {
    try {
        const target = encodeURIComponent(url)
        const response = await fetch(`https://r.jina.ai/${target}`, {
            method: 'GET',
            headers: {
                'Accept': 'text/plain',
                'User-Agent': 'Mozilla/5.0 (compatible; LinkSaver/1.0)'
            }
        })

        if (!response.ok) {
            console.warn(`Jina AI API returned ${response.status} for ${url}`)
            return 'Summary generation temporarily unavailable. Please try again later.'
        }

        let summary = await response.text()
        summary = cleanSummary(summary) || 'No summary available for this page.'

        // Limit to 200 characters
        if (summary.length > 200) {
            summary = summary.slice(0, 200) + '...';
        }

        return summary;
    } catch (error) {
        console.error('Error generating summary:', error)
        return 'Summary generation failed. Please try again later.';
    }
}

export async function extractFavicon(url: string): Promise<string> {
    try {
        const urlObj = new URL(url)
        return `${urlObj.protocol}//${urlObj.hostname}/favicon.ico`
    } catch (error) {
        console.error('Error extracting favicon:', error)
        return ''
    }
}

export async function extractTitle(url: string): Promise<string> {
    try {
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'User-Agent': 'Mozilla/5.0 (compatible; LinkSaver/1.0)'
            }
        })

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`)
        }

        const html = await response.text()
        const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i)
        return titleMatch ? titleMatch[1].trim() : new URL(url).hostname
    } catch (error) {
        console.error('Error extracting title:', error)
        try {
            return new URL(url).hostname
        } catch {
            return 'Unknown Page'
        }
    }
} 