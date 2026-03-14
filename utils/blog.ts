import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const blogDirectory = path.join(process.cwd(), 'blog')

export interface PostData {
  slug: string
  title: string
  date: string
  excerpt: string
  category: string
  content: string
}

export function getAllPosts(): PostData[] {
  if (!fs.existsSync(blogDirectory)) return []
  
  const fileNames = fs.readdirSync(blogDirectory)
  const allPostsData = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.md$/, '')
    const fullPath = path.join(blogDirectory, fileName)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data, content } = matter(fileContents)

    return {
      slug,
      content,
      ...(data as { title: string; date: string; excerpt: string; category: string }),
    }
  })

  return allPostsData.sort((a, b) => (a.date < b.date ? 1 : -1))
}
