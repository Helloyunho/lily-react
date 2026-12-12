import { useState } from 'react'
import { ArrowLeftRightIcon, BanknoteIcon, CreditCardIcon } from 'lucide-react'
import { GridList, GridListItem } from '@/registry/ui/grid-list'

const services = [
  { label: 'Payments', icon: CreditCardIcon },
  { label: 'Savings', icon: BanknoteIcon },
  { label: 'Transfers', icon: ArrowLeftRightIcon }
]

export default function GridListDemo () {
  const [selected, setSelected] = useState('')
  return (
    <div className='w-full max-w-md'>
      <GridList>
        {services.map((service) => (
          <GridListItem key={service.label} media={<service.icon className='size-6' />} onClick={() => setSelected(service.label)}>
            {service.label}
          </GridListItem>
        ))}
      </GridList>
      <p role='status' className='px-6 pt-3 text-sm'>{selected ? `${selected} selected` : ''}</p>
    </div>
  )
}
