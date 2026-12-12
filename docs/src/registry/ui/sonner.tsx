import { Toaster as Sonner, type ToasterProps } from 'sonner'

export { toast } from 'sonner'

// Pass `theme='dark'` / `'light'` to follow your own theme switch; the default follows the OS.
export function Toaster ({ ...props }: ToasterProps) {
  return (
    <Sonner
      className='toaster group'
      style={{
        '--normal-bg': 'var(--bg-elevated)',
        '--normal-text': 'var(--text)',
        '--normal-border': 'transparent',
        '--border-radius': '1.5rem',
        fontFamily: 'inherit'
      } as React.CSSProperties}
      {...props}
    />
  )
}
