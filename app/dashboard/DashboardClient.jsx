'use client'

import { useState } from 'react'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'
import { InputText } from 'primereact/inputtext'
import { Button } from 'primereact/button'
import { useRouter } from 'next/navigation'

export default function DashboardClient({ initialData }) {
  const [comments, setComments] = useState(initialData)
  const [filtered, setFiltered] = useState(initialData)
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)
  const router = useRouter()

  // Search function
  const handleSearch = (value) => {
    setSearch(value)
    if (value.trim() === '') setFiltered(comments)
    else {
      const lower = value.toLowerCase()
      setFiltered(
        comments.filter(
          (c) =>
            c.name.toLowerCase().includes(lower) ||
            c.email.toLowerCase().includes(lower) ||
            c.body.toLowerCase().includes(lower)
        )
      )
    }
  }

  // Delete selected
  const handleDelete = () => {
    if (!selected) {
      alert('Select a comment first')
      return
    }
    setFiltered(filtered.filter((c) => c.id !== selected.id))
    setComments(comments.filter((c) => c.id !== selected.id))
    setSelected(null)
  }

  return (
    <div className='p-4 flex flex-col items-center min-h-screen bg-gray-50'>
      <h1 className='text-2xl font-bold mb-4 text-black'>Dashboard</h1>

      <div className='flex flex-col sm:flex-row gap-2 mb-4 w-full max-w-3xl'>
        <span className='p-input-icon-left w-full sm:w-auto flex-1'>
          <i className='pi pi-search' />
          <InputText
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder='Search...'
            className='w-full'
          />
        </span>

        <div className='flex gap-2 justify-center sm:justify-end w-full sm:w-auto'>
          <Button
            label='Delete'
            icon='pi pi-trash'
            severity='danger'
            onClick={handleDelete}
            className='w-full sm:w-auto'
          />
          <Button
            label='Create Comment'
            icon='pi pi-plus'
            onClick={() => router.push('/createcomment')}
            className='w-full sm:w-auto'
          />
        </div>
      </div>

      <div className='w-full max-w-3xl'>
        {filtered.length === 0 ? (
          <p className='text-center text-gray-600 py-10'>Waiting for data...</p>
        ) : (
          <DataTable
            value={filtered}
            selectionMode='single'
            selection={selected}
            onSelectionChange={(e) => setSelected(e.value)}
            paginator
            rows={10}
            responsiveLayout='scroll'
            className='text-black'
          >
            <Column selectionMode='single' headerStyle={{ width: '3em' }} />
            <Column field='id' header='ID' sortable />
            <Column field='name' header='Name' sortable />
            <Column field='email' header='Email' sortable />
            <Column field='body' header='Comment' />
          </DataTable>
        )}
      </div>
    </div>
  )
}
