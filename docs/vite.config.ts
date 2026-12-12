import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
import { compile } from '@mdx-js/mdx'
import remarkGfm from 'remark-gfm'
import remarkFrontmatter from 'remark-frontmatter'
import remarkMdxFrontmatter from 'remark-mdx-frontmatter'
import rehypeSlug from 'rehype-slug'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    {
      // compiles .mdx to React modules (a tiny stand-in for @mdx-js/rollup, which this Vite version doesn't need)
      name: 'mdx',
      enforce: 'pre',
      async transform (code, id) {
        // ids can carry a query (?t=… on HMR, ?import), so test the bare path
        if (!id.split('?')[0].endsWith('.mdx')) return
        const file = await compile({ value: code, path: id }, {
          jsx: false,
          jsxImportSource: 'react',
          development: false,
          providerImportSource: '@mdx-js/react',
          remarkPlugins: [remarkGfm, remarkFrontmatter, remarkMdxFrontmatter],
          rehypePlugins: [rehypeSlug]
        })
        return { code: String(file), map: file.map }
      }
    },
    react(),
    tailwindcss()
  ],
  // scan every demo up front so Vite doesn't re-optimize (and reload) as you open each page
  optimizeDeps: {
    entries: ['index.html', 'src/examples/*.tsx'],
    // only imported from compiled .mdx modules, which the scanner can't see
    include: ['@mdx-js/react', 'react/jsx-runtime']
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
