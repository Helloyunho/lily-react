import { Avatar, AvatarGroup, AvatarGroupCount } from '@/registry/ui/avatar'

export default function AvatarGroupDemo () {
  return (
    <AvatarGroup>
      <Avatar src='/favicon.svg' alt='lily' />
      <Avatar fallback='LL' alt='Levi Laine' />
      <Avatar fallback='MJ' alt='Mia Jung' />
      <Avatar alt='Unknown user' />
      <AvatarGroupCount>+3</AvatarGroupCount>
    </AvatarGroup>
  )
}
