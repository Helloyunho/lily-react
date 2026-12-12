import { createContext, useContext, useId, useMemo } from 'react'
import * as RechartsPrimitive from 'recharts'
import { cn } from '@/registry/lib/utils'

export const THEMES = { light: '', dark: '.dark' } as const

export type ChartConfig = {
  [key in string]: {
    label?: React.ReactNode
    icon?: React.ComponentType
  } & (
    | { color?: string, theme?: never }
    | { color?: never, theme: Record<keyof typeof THEMES, string> }
  )
}

type ChartContextValue = { config: ChartConfig }

const ChartContext = createContext<ChartContextValue | null>(null)

export function useChart () {
  const context = useContext(ChartContext)
  if (!context) throw new Error('useChart must be used within a <ChartContainer />')
  return context
}

// Helper to extract an item's config from a recharts payload.
export function getPayloadConfigFromPayload (config: ChartConfig, payload: unknown, key: string) {
  if (typeof payload !== 'object' || payload === null) return undefined

  const nested = 'payload' in payload && typeof payload.payload === 'object' && payload.payload !== null
    ? payload.payload as Record<string, unknown>
    : undefined

  let configLabelKey: string = key
  if (key in payload && typeof (payload as Record<string, unknown>)[key] === 'string') {
    configLabelKey = (payload as Record<string, string>)[key]
  } else if (nested && key in nested && typeof nested[key] === 'string') {
    configLabelKey = nested[key] as string
  }

  return configLabelKey in config ? config[configLabelKey] : config[key]
}

function ChartStyle ({ id, config }: { id: string, config: ChartConfig }) {
  const colorConfig = Object.entries(config).filter(([, item]) => item.theme || item.color)
  if (!colorConfig.length) return null

  const css = Object.entries(THEMES)
    .map(([theme, prefix]) => {
      const lines = colorConfig.map(([key, item]) => {
        const color = item.theme?.[theme as keyof typeof item.theme] || item.color
        return color ? `  --color-${key}: ${color};` : null
      })
      return `${prefix} [data-chart=${id}] {\n${lines.filter(Boolean).join('\n')}\n}`
    })
    .join('\n')

  return <style dangerouslySetInnerHTML={{ __html: css }} />
}

export function ChartContainer ({ id, className, children, config, ...props }: React.ComponentProps<'div'> & {
  config: ChartConfig
  children: React.ComponentProps<typeof RechartsPrimitive.ResponsiveContainer>['children']
}) {
  const uniqueId = useId()
  const chartId = `chart-${id || uniqueId.replace(/:/g, '')}`
  const value = useMemo(() => ({ config }), [config])

  return (
    <ChartContext.Provider value={value}>
      <div
        data-chart={chartId}
        data-slot='chart'
        className={cn(
          'lily-chart-container-1 flex aspect-video justify-center overflow-visible text-xs',
          // keep the hovered category visible without covering the chart in recharts' default fill
          '[&_.recharts-cartesian-axis-tick_text]:fill-(--text)/40 [&_.recharts-cartesian-axis-tick_text]:font-normal',
          '[&_.recharts-cartesian-grid_line[stroke="#ccc"]]:stroke-(--text)/8',
          '[&_.recharts-curve.recharts-tooltip-cursor]:stroke-(--text)/8',
          '[&_.recharts-polar-grid_[stroke="#ccc"]]:stroke-(--text)/8',
          '[&_.recharts-radial-bar-background-sector]:fill-(--text)/8 [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-(--text)/8',
          '[&_.recharts-reference-line_[stroke="#ccc"]]:stroke-(--text)/8',
          '[&_.recharts-dot[stroke="#fff"]]:stroke-transparent [&_.recharts-layer]:outline-hidden [&_.recharts-sector]:outline-hidden [&_.recharts-sector[stroke="#fff"]]:stroke-transparent [&_.recharts-surface]:outline-hidden',
          'lily-chart-container-2 [&_.recharts-axis-line]:stroke-0 [&_.recharts-cartesian-axis-tick-line]:stroke-0',
          className
        )}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        <RechartsPrimitive.ResponsiveContainer>
          {children}
        </RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  )
}

export const ChartTooltip = RechartsPrimitive.Tooltip

type TooltipItem = {
  type?: string
  value?: unknown
  name?: unknown
  dataKey?: unknown
  color?: string
  payload?: Record<string, unknown> & { fill?: string }
}

export function ChartTooltipContent ({ active, payload, className, indicator = 'dot', hideLabel = false, hideIndicator = false, label, labelFormatter, labelClassName, formatter, color, nameKey, labelKey }: {
  active?: boolean
  payload?: TooltipItem[]
  className?: string
  indicator?: 'line' | 'dot' | 'dashed'
  hideLabel?: boolean
  hideIndicator?: boolean
  label?: unknown
  labelFormatter?: (value: unknown, payload: TooltipItem[]) => React.ReactNode
  labelClassName?: string
  formatter?: (value: unknown, name: unknown, item: TooltipItem, index: number, payload: unknown) => React.ReactNode
  color?: string
  nameKey?: string
  labelKey?: string
}) {
  const { config } = useChart()

  const tooltipLabel = useMemo(() => {
    if (hideLabel || !payload?.length) return null

    const [item] = payload
    const key = `${labelKey || item?.dataKey || item?.name || 'value'}`
    const itemConfig = getPayloadConfigFromPayload(config, item, key)
    const value = !labelKey && typeof label === 'string'
      ? config[label]?.label || label
      : itemConfig?.label

    if (labelFormatter) {
      return <div className={cn('lily-chart-tooltip-1 font-medium text-(--text)', labelClassName)}>{labelFormatter(value, payload)}</div>
    }
    if (!value) return null
    return <div className={cn('lily-chart-tooltip-1 font-medium text-(--text)', labelClassName)}>{value}</div>
  }, [label, labelFormatter, payload, hideLabel, labelClassName, config, labelKey])

  if (!active || !payload?.length) return null

  const nestLabel = payload.length === 1 && indicator !== 'dot'

  return (
    <div className={cn('lily-chart-tooltip-2 grid min-w-[9rem] items-start gap-1.5 rounded-xl border border-(--text)/8 bg-(--bg-elevated) px-3 py-2 text-xs tracking-[-0.3px] shadow-lg', className)}>
      {!nestLabel ? tooltipLabel : null}
      <div className='lily-chart-tooltip-3 grid gap-1.5'>
        {payload.filter((item) => item.type !== 'none').map((item, index) => {
          const key = `${nameKey || item.name || item.dataKey || 'value'}`
          const itemConfig = getPayloadConfigFromPayload(config, item, key)
          const indicatorColor = color || item.payload?.fill || item.color

          return (
            <div
              key={`${item.dataKey ?? index}`}
              className={cn('lily-chart-tooltip-4 flex w-full flex-wrap items-stretch gap-2 [&>svg]:size-2.5 [&>svg]:text-(--text)/40', indicator === 'dot' && 'items-center')}
            >
              {formatter && item.value !== undefined && item.name
                ? formatter(item.value, item.name, item, index, item.payload)
                : (
                    <>
                      {itemConfig?.icon
                        ? <itemConfig.icon />
                        : !hideIndicator && (
                            <div
                              style={{ '--color-bg': indicatorColor, '--color-border': indicatorColor } as React.CSSProperties}
                              className={cn(
                                'lily-chart-tooltip-5 shrink-0 rounded-[2px] border-(--color-border) bg-(--color-bg)',
                                indicator === 'dot' && 'size-2.5',
                                indicator === 'line' && 'lily-chart-tooltip-6 h-full w-1',
                                indicator === 'dashed' && 'lily-chart-tooltip-7 w-0 border-[1.5px] border-dashed bg-transparent',
                                nestLabel && indicator === 'dashed' && 'my-0.5'
                              )}
                            />
                          )}
                      <div className={cn('lily-chart-tooltip-8 flex flex-1 shrink-0 justify-between leading-none', nestLabel ? 'items-end' : 'items-center')}>
                        <div className='lily-chart-tooltip-9 grid gap-1.5'>
                          {nestLabel ? tooltipLabel : null}
                          <span className='lily-chart-tooltip-10 text-(--text)/56'>{itemConfig?.label || String(item.name)}</span>
                        </div>
                        {item.value !== undefined && item.value !== null && (
                          <span className='lily-chart-tooltip-11 font-medium text-(--text) tabular-nums'>
                            {typeof item.value === 'number' ? item.value.toLocaleString() : String(item.value)}
                          </span>
                        )}
                      </div>
                    </>
                  )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export const ChartLegend = RechartsPrimitive.Legend

export function ChartLegendContent ({ className, hideIcon = false, payload, verticalAlign = 'bottom', nameKey }: {
  className?: string
  hideIcon?: boolean
  payload?: ReadonlyArray<{ type?: string, value?: unknown, dataKey?: unknown, color?: string }>
  verticalAlign?: 'top' | 'bottom' | 'middle'
  nameKey?: string
}) {
  const { config } = useChart()
  if (!payload?.length) return null

  return (
    <div className={cn('flex items-center justify-center gap-4', verticalAlign === 'top' ? 'pb-3' : 'pt-3', className)}>
      {payload.filter((item) => item.type !== 'none').map((item, index) => {
        const key = `${nameKey || item.dataKey || 'value'}`
        const itemConfig = getPayloadConfigFromPayload(config, item, key)
        return (
          <div key={index} className='flex items-center gap-1.5 [&>svg]:size-3 [&>svg]:text-(--text)/40'>
            {itemConfig?.icon && !hideIcon
              ? <itemConfig.icon />
              : <div className='size-2.5 shrink-0 rounded-[4px]' style={{ backgroundColor: item.color }} />}
            {itemConfig?.label ?? String(item.value)}
          </div>
        )
      })}
    </div>
  )
}
