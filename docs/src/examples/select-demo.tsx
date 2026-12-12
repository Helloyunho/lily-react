import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/registry/ui/select'

export default function SelectDemo () {
  return (
    <Select>
      <SelectTrigger><SelectValue placeholder='Select a fruit' /></SelectTrigger>
      <SelectContent>
        <SelectItem value='Apple'>Apple</SelectItem>
        <SelectItem value='Banana'>Banana</SelectItem>
        <SelectItem value='Blueberry'>Blueberry</SelectItem>
        <SelectItem value='Grapes'>Grapes</SelectItem>
        <SelectItem value='Pineapple'>Pineapple</SelectItem>
      </SelectContent>
    </Select>
  )
}
