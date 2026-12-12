import { Select, SelectContent, SelectGroup, SelectGroupHeading, SelectItem, SelectSeparator, SelectTrigger, SelectValue } from '@/registry/ui/select'

export default function SelectGroupDemo () {
  return (
    <Select>
      <SelectTrigger><SelectValue placeholder='Select a timezone' /></SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectGroupHeading>Asia</SelectGroupHeading>
          <SelectItem value='Seoul'>Seoul</SelectItem>
          <SelectItem value='Tokyo'>Tokyo</SelectItem>
          <SelectItem value='Singapore'>Singapore</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectGroupHeading>Europe</SelectGroupHeading>
          <SelectItem value='London'>London</SelectItem>
          <SelectItem value='Berlin'>Berlin</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
