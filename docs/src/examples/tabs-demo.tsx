import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/registry/ui/tabs'

export default function TabsDemo () {
  return (
    <Tabs defaultValue='account' className='w-full max-w-md'>
      <TabsList>
        <TabsTrigger value='account'>Account</TabsTrigger>
        <TabsTrigger value='password'>Password</TabsTrigger>
      </TabsList>
      <TabsContent value='account' className='text-sm leading-[1.6] tracking-[-0.39px] text-(--text)/72'>
        Make changes to your account here. Click save when you&apos;re done.
      </TabsContent>
      <TabsContent value='password' className='text-sm leading-[1.6] tracking-[-0.39px] text-(--text)/72'>
        Change your password here. You&apos;ll be signed out afterwards.
      </TabsContent>
    </Tabs>
  )
}
