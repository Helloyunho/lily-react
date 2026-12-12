import { Avatar } from '@/registry/ui/avatar'

export default function AvatarDemo () {
  return (
    <div className='flex flex-wrap items-center gap-3'>
      <Avatar size='sm' src='/favicon.svg' alt='lily' />
      <Avatar src='/favicon.svg' alt='lily' />
      <Avatar size='lg' alt='Unknown user' />
      <Avatar size='xl' alt='Unknown user' />
    </div>
  )
}
