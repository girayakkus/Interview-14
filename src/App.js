import React, { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  return <Pagination />
}

const Pagination = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const itemsPerPage = 5

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true)
        const response = await axios.get(
          'https://randomuser.me/api/?results=19'
        )
        const cleaned = response.data.results.map((user) => ({
          name: `${user.name.first} ${user.name.last}`,
          age: user.dob.age,
          email: user.email,
        }))
        setUsers(cleaned)
      } catch (error) {
        console.error('Veri alınırken hata oluştu:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white shadow-md rounded-xl p-6">
        <h1 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Kullanıcı Listesi
        </h1>
        {loading ? (
          <p className="text-center text-gray-500">Yükleniyor...</p>
        ) : (
          <Pages content={users} itemsPerPage={itemsPerPage} />
        )}
      </div>
    </div>
  )
}

const Pages = ({ content, itemsPerPage }) => {
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.ceil(content.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const currentItems = content.slice(startIndex, startIndex + itemsPerPage)

  return (
    <div>
      <ul className="space-y-4">
        {currentItems.map((user, i) => (
          <li key={i} className="border rounded-lg p-4 bg-gray-50 shadow-sm">
            <p className="text-lg font-medium text-gray-700">{user.name}</p>
            <p className="text-sm text-gray-600">Yaş: {user.age}</p>
            <p className="text-sm text-gray-600">Email: {user.email}</p>
          </li>
        ))}
      </ul>

      <div className="flex justify-center mt-6 space-x-2">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            onClick={() => setCurrentPage(i + 1)}
            className={`px-4 py-2 rounded-md border ${
              currentPage === i + 1
                ? 'bg-blue-600 text-white font-semibold'
                : 'bg-white text-gray-700 hover:bg-blue-100'
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  )
}

export default App
