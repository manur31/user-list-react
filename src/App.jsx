import { useEffect, useState } from "react"
import UserList from "./components/UserList"

function App() {

  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const url = 'https://jsonplaceholder.typicode.com/users'

  useEffect(() => {
    setLoading(true)
    const fetchData = async () => {
      try {
        const response = await fetch(url)
  
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json()
        setUsers(data)

      } catch (error) {
        console.log(error)
      }
    }

    fetchData()
    setTimeout(() => setLoading(false), 1500)
  }, [])

  return (
    <main>
      <h1 className="bg-blue-950 text-white text-4xl text-center py-6">Lista de Usuarios</h1>
      {loading ? (
        <article className="p-6 bg-neutral-900 h-screen">
          <div className="animate-pulse">
              <div className="h-6 bg-neutral-700 rounded w-1/2 mb-4"></div>
              <div className="h-4 bg-neutral-700 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-neutral-700 rounded w-2/3"></div>
          </div>
        </article>
      ) : (
        <UserList users={users}/> 
      )
      }
    </main>
  )
}

export default App