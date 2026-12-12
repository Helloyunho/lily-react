import { Link } from '@/registry/ui/link'

export default function LinkDemo () {
  return (
    <p className='max-w-md text-sm leading-[1.6] tracking-[-0.39px] text-(--text)/72'>
      lily ships its components as source you copy, so you can read the <Link href='/docs/installation'>installation guide</Link> or browse
      the source on <Link href='https://github.com/levish0/lily-svelte'>GitHub</Link> — external links open in a new tab on their own.
    </p>
  )
}
