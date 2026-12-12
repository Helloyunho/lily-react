import { useState } from 'react'
import { Button } from '@/registry/ui/button'

export default function ButtonLoadingDemo () {
  const [saving, setSaving] = useState(false)

  function save () {
    setSaving(true)
    setTimeout(() => setSaving(false), 2000)
  }

  return <Button loading={saving} onClick={save}>Save changes</Button>
}
