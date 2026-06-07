'use client'

import { useState, useEffect } from 'react'

interface User {
  id: number
  email: string
  name: string | null
  createdAt: string
}

export default function Home() {
  const [users, setUsers] = useState<User[]>([])
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)

  // GET so'rovi - foydalanuvchilarni olish
  const fetchUsers = async () => {
    try {
      const response = await fetch('/api/users')
      const result = await response.json()
      if (result.success) {
        setUsers(result.data)
      }
    } catch (error) {
      console.error('Xatolik:', error)
    }
  }

  // POST so'rovi - yangi foydalanuvchi qo'shish
  const createUser = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, name }),
      })

      const result = await response.json()

      if (result.success) {
        // Muvaffaqiyatli bo'lsa, ro'yxatni yangilash
        setEmail('')
        setName('')
        await fetchUsers()
        alert('Foydalanuvchi yaratildi!')
      } else {
        alert(result.error)
      }
    } catch (error) {
      console.error('Xatolik:', error)
      alert('Xatolik yuz berdi')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold mb-6">Foydalanuvchilar</h1>
      
      {/* POST form */}
      <form onSubmit={createUser} className="mb-8 p-4 border rounded">
        <h2 className="text-xl mb-4">Yangi foydalanuvchi qo'shish</h2>
        <div className="space-y-3">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border p-2 rounded w-full"
            required
          />
          <input
            type="text"
            placeholder="Ism (ixtiyoriy)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-2 rounded w-full"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-500 text-white px-4 py-2 rounded disabled:bg-gray-400"
          >
            {loading ? 'Qo\'shilmoqda...' : 'Qo\'shish'}
          </button>
        </div>
      </form>

      {/* GET - foydalanuvchilar ro'yxati */}
      <div>
        <h2 className="text-xl mb-4">Foydalanuvchilar ro'yxati</h2>
        <ul className="space-y-2">
          {users.map((user) => (
            <li key={user.id} className="border p-3 rounded">
              <p><strong>Email:</strong> {user.email}</p>
              {user.name && <p><strong>Ism:</strong> {user.name}</p>}
              <p className="text-sm text-gray-500">
                Qo'shilgan: {new Date(user.createdAt).toLocaleDateString()}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}