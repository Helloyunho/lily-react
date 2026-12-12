import { RouterProvider, createBrowserRouter } from 'react-router'
import { SiteLayout, DocsLayout } from './layout'
import { DocPage, NotFound } from './pages'
import { Home } from './home'

const router = createBrowserRouter([
  {
    element: <SiteLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'docs', element: <DocsLayout />, children: [{ path: '*', element: <DocPage /> }, { index: true, element: <DocPage /> }] },
      { path: '*', element: <NotFound /> }
    ]
  }
])

export function SiteApp () {
  return <RouterProvider router={router} />
}
