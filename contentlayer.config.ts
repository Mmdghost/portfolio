import { defineDocumentType, makeSource } from 'contentlayer/source-files'
import readingTime from 'reading-time'

export const Post = defineDocumentType(() => ({
  name: 'Post',
  filePathPattern: `blog/**/*.mdx`,
  contentType: 'mdx',
  fields: {
    title: { type: 'string', required: true },
    date: { type: 'date', required: true },
    excerpt: { type: 'string', required: true },
    cover: { type: 'string', required: false },
    lang: { type: 'enum', options: ['fr', 'en'], required: true }
  },
  computedFields: {
    slug: {
      type: 'string',
      resolve: (doc) => doc._raw.flattenedPath.replace(/^blog\//, '')
    },
    readingTime: {
      type: 'string',
      resolve: (doc) => readingTime(doc.body.raw).text
    }
  }
}))

export const Project = defineDocumentType(() => ({
  name: 'Project',
  filePathPattern: `projects/**/*.mdx`,
  contentType: 'mdx',
  fields: {
    title: { type: 'string', required: true },
    desc: { type: 'string', required: true },
    tech: { type: 'list', of: { type: 'string' }, required: true },
    github: { type: 'string', required: true },
    demo: { type: 'string', required: true },
    image: { type: 'string', required: true },
    lang: { type: 'enum', options: ['fr', 'en'], required: true }
  },
  computedFields: {
    slug: {
      type: 'string',
      resolve: (doc) => doc._raw.flattenedPath.replace(/^projects\//, '')
    }
  }
}))

export default makeSource({
  contentDirPath: 'content',
  documentTypes: [Post, Project]
})
