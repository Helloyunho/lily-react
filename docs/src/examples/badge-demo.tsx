import { Badge } from '@/registry/ui/badge'

export default function BadgeDemo () {
  return (
    <div className='flex flex-wrap items-center gap-3'>
      <Badge>Badge</Badge>
      <Badge className='bg-(--text) text-(--bg)'>Inverted</Badge>
      <Badge href='https://github.com/levish0/lily-svelte'>Link</Badge>
    </div>
  )
}
