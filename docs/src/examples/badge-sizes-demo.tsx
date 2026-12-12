import { Badge, type BadgeColor, type BadgeSize } from '@/registry/ui/badge'

const sizes: BadgeSize[] = ['xs', 'sm', 'md', 'lg']
const colors: BadgeColor[] = ['blue', 'teal', 'green', 'red', 'yellow', 'elephant']

export default function BadgeSizesDemo () {
  return (
    <div className='flex flex-col gap-5'>
      <div className='flex flex-wrap items-center gap-2'>
        {sizes.map((size) => <Badge key={size} size={size} variant='solid'>{size}</Badge>)}
      </div>
      {(['solid', 'soft'] as const).map((variant) => (
        <div key={variant} className='flex flex-wrap items-center gap-2'>
          {colors.map((color) => <Badge key={color} color={color} variant={variant}>{color}</Badge>)}
        </div>
      ))}
    </div>
  )
}
