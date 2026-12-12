import { Pie, PieChart } from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/registry/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/registry/ui/chart'

const chartData = [
  { browser: 'chrome', visitors: 275, fill: 'var(--color-chrome)' },
  { browser: 'safari', visitors: 200, fill: 'var(--color-safari)' },
  { browser: 'firefox', visitors: 187, fill: 'var(--color-firefox)' },
  { browser: 'edge', visitors: 173, fill: 'var(--color-edge)' },
  { browser: 'other', visitors: 90, fill: 'var(--color-other)' }
]

const chartConfig = {
  visitors: { label: 'Visitors' },
  chrome: { label: 'Chrome', color: 'var(--chart-1)' },
  safari: { label: 'Safari', color: 'var(--chart-2)' },
  firefox: { label: 'Firefox', color: 'var(--chart-3)' },
  edge: { label: 'Edge', color: 'var(--chart-4)' },
  other: { label: 'Other', color: 'var(--chart-5)' }
} satisfies ChartConfig

export default function ChartPieDemo () {
  return (
    <Card className='w-full max-w-lg'>
      <CardHeader className='items-center'>
        <CardTitle>Pie Chart</CardTitle>
        <CardDescription>January - June 2026</CardDescription>
      </CardHeader>
      <CardContent className='flex-1'>
        <ChartContainer config={chartConfig} className='mx-auto aspect-square w-full max-w-[250px]'>
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent hideLabel nameKey='browser' />} />
            <Pie data={chartData} dataKey='visitors' nameKey='browser' />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
