declare module '*.mdx' {
  import type { ComponentType } from 'react'
  export const frontmatter: { title: string, description?: string, links?: { source?: string } }
  const Content: ComponentType
  export default Content
}
