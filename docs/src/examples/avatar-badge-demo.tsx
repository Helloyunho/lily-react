import { Avatar, AvatarBadge } from '@/registry/ui/avatar'

export default function AvatarBadgeDemo () {
  return (
    <div className='flex flex-wrap items-center gap-3'>
      <Avatar size='sm' src='/favicon.svg' alt='lily'><AvatarBadge className='bg-emerald-500' /></Avatar>
      <Avatar src='/favicon.svg' alt='lily'><AvatarBadge className='bg-emerald-500' /></Avatar>
      <Avatar size='lg' fallback='LL' alt='Levi Laine'><AvatarBadge className='bg-amber-500' /></Avatar>
      <Avatar size='xl' alt='Unknown user'><AvatarBadge className='bg-(--text)/24' /></Avatar>
    </div>
  )
}
