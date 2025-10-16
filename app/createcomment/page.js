'use client'

import { useForm } from 'react-hook-form'
import { useRouter } from 'next/navigation'

export default function CreateCommentPage() {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const router = useRouter()

  const onSubmit = async (data) => {
    const res = await fetch('https://jsonplaceholder.typicode.com/comments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (res.ok) {
      alert('Comment created successfully!')
      router.push('/dashboard')
    } else {
      alert('Failed to create comment')
    }
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-50 p-4'>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='bg-white p-6 rounded-2xl shadow-md w-full max-w-md text-black'
      >
        <h1 className='text-2xl font-semibold text-center mb-6'>Create Comment</h1>

        <div className='mb-4'>
          <label className='block text-sm font-medium mb-1'>Name</label>
          <input
            {...register('name', { required: true })}
            className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none'
          />
          {errors.name && <p className='text-red-500 text-sm mt-1'>Name is required</p>}
        </div>

        <div className='mb-4'>
          <label className='block text-sm font-medium mb-1'>Email</label>
          <input
            {...register('email', { required: true, pattern: /^\S+@\S+$/i })}
            className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none'
          />
          {errors.email && <p className='text-red-500 text-sm mt-1'>Valid email required</p>}
        </div>

        <div className='mb-4'>
          <label className='block text-sm font-medium mb-1'>Body</label>
          <textarea
            {...register('body', { required: true })}
            rows={4}
            className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none'
          ></textarea>
          {errors.body && <p className='text-red-500 text-sm mt-1'>Body is required</p>}
        </div>

        <button
          type='submit'
          className='w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition'
        >
          Submit
        </button>
      </form>
    </div>
  )
}
