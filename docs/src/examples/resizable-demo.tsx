import { ResizableHandle, ResizablePane, ResizablePaneGroup } from '@/registry/ui/resizable'

export default function ResizableDemo () {
  return (
    <ResizablePaneGroup orientation='horizontal' className='h-52 w-full max-w-md overflow-hidden rounded-3xl bg-(--text)/5'>
      <ResizablePane defaultSize='35%' minSize='20%'>
        <div className='flex h-full flex-col gap-1 p-5 text-sm tracking-[-0.39px]'>
          <span className='font-medium text-(--text)'>Sidebar</span>
          <span className='text-(--text)/56'>Drag the divider →</span>
        </div>
      </ResizablePane>
      <ResizableHandle />
      <ResizablePane defaultSize='65%'>
        <div className='flex h-full items-center justify-center p-5 text-sm font-medium tracking-[-0.39px] text-(--text)/72'>
          Content
        </div>
      </ResizablePane>
    </ResizablePaneGroup>
  )
}
