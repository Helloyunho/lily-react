export type NavItem = { title: string, href: string }
export type NavSection = { title: string, items: NavItem[] }

// One entry per component page in `content/components/`. Keep in sync with the files there.
const components: Array<[title: string, slug: string]> = [
  ['Accordion', 'accordion'],
  ['Action Footer', 'action-footer'],
  ['Alert', 'alert'],
  ['Alert Dialog', 'alert-dialog'],
  ['Aspect Ratio', 'aspect-ratio'],
  ['Avatar', 'avatar'],
  ['Badge', 'badge'],
  ['Breadcrumb', 'breadcrumb'],
  ['Button', 'button'],
  ['Button Group', 'button-group'],
  ['Calendar', 'calendar'],
  ['Card', 'card'],
  ['Carousel', 'carousel'],
  ['Chart', 'chart'],
  ['Checkbox', 'checkbox'],
  ['Choice Group', 'choice-group'],
  ['Code Block', 'code-block'],
  ['Collapsible', 'collapsible'],
  ['Command', 'command'],
  ['Context Menu', 'context-menu'],
  ['Copy Button', 'copy-button'],
  ['Data Table', 'data-table'],
  ['Date Picker', 'date-picker'],
  ['Dialog', 'dialog'],
  ['Drawer', 'drawer'],
  ['Dropdown Menu', 'dropdown-menu'],
  ['Empty', 'empty'],
  ['Field', 'field'],
  ['File Drop Zone', 'file-drop-zone'],
  ['Form', 'form'],
  ['Grid List', 'grid-list'],
  ['Hover Card', 'hover-card'],
  ['Image Cropper', 'image-cropper'],
  ['Input', 'input'],
  ['Input Group', 'input-group'],
  ['Input OTP', 'input-otp'],
  ['Kbd', 'kbd'],
  ['Label', 'label'],
  ['Link', 'link'],
  ['List Row', 'list-row'],
  ['Menubar', 'menubar'],
  ['Navigation Menu', 'navigation-menu'],
  ['Number Field', 'number-field'],
  ['Pagination', 'pagination'],
  ['Password', 'password'],
  ['Phone Input', 'phone-input'],
  ['PM Command', 'pm-command'],
  ['Popover', 'popover'],
  ['Progress', 'progress'],
  ['Radio Group', 'radio-group'],
  ['Range Calendar', 'range-calendar'],
  ['Resizable', 'resizable'],
  ['Scroll Area', 'scroll-area'],
  ['Search Field', 'search-field'],
  ['Select', 'select'],
  ['Separator', 'separator'],
  ['Sheet', 'sheet'],
  ['Sidebar', 'sidebar'],
  ['Skeleton', 'skeleton'],
  ['Slider', 'slider'],
  ['Sonner', 'sonner'],
  ['Spinner', 'spinner'],
  ['Stepper', 'stepper'],
  ['Switch', 'switch'],
  ['Table', 'table'],
  ['Tabs', 'tabs'],
  ['Tags Input', 'tags-input'],
  ['Textarea', 'textarea'],
  ['Toc', 'toc'],
  ['Toggle', 'toggle'],
  ['Toggle Group', 'toggle-group'],
  ['Tooltip', 'tooltip'],
  ['Top', 'top']
]

export const docsNav: NavSection[] = [
  {
    title: 'Getting Started',
    items: [
      { title: 'Introduction', href: '/docs' },
      { title: 'Installation', href: '/docs/installation' },
      { title: 'Dark Mode', href: '/docs/dark-mode' }
    ]
  },
  {
    title: 'Components',
    items: [
      { title: 'Overview', href: '/docs/components' },
      ...components.map(([title, slug]) => ({ title, href: `/docs/components/${slug}` }))
    ]
  }
]

export const flatNav = docsNav.flatMap((section) => section.items)

export function findNeighbors (pathname: string) {
  const i = flatNav.findIndex((item) => item.href === pathname)
  return { previous: i > 0 ? flatNav[i - 1] : undefined, next: i >= 0 ? flatNav[i + 1] : undefined }
}

// content file for a docs path, e.g. /docs/components/button -> /content/components/button.mdx
export function contentPath (pathname: string) {
  const rel = pathname.replace(/^\/docs\/?/, '').replace(/\/$/, '')
  if (rel === '') return '/content/index.mdx'
  return rel === 'components' ? '/content/components/index.mdx' : `/content/${rel}.mdx`
}
