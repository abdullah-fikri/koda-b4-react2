import { useState, useEffect } from "react"
import { Card } from "../component/card"
import { Input } from "../component/searchInput"
import { Link } from "react-router-dom"

function HomePage() {
  const [users, setUsers] = useState([])   
  const [filteredUsers, setFilteredUsers] = useState([])

  const getData = async () => {
    const data = await fetch("https://rickandmortyapi.com/api/character")
    const dataUser = await data.json()
    setUsers(dataUser.results)
    setFilteredUsers(dataUser.results) 
  }

  function filtered(event) {
    event.preventDefault()
    const keyword = event.target.pencarian.value.toLowerCase()
    const hasil = users.filter((u) =>
      u.name.toLowerCase().includes(keyword)
    )
    setFilteredUsers(hasil)
  }

  useEffect(() => {
    getData()
  }, [])

  return (
    <div className="min-h-screen bg-gray-900 p-8">
      <Input onSubmit={filtered} />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredUsers.map((data) => 
            <Link key={data.id} to={`/character/${data.id}`}>
            <Card img={data.image} name={data.name} />
            </Link>
        )}
      </div>
    </div>
  )
}

export default HomePage
