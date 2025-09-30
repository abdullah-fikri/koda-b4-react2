import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"

export function DetailCharacterPage() {
  const { id } = useParams()
  const [character, setCharacter] = useState(null)
  const [loading, setLoading] = useState(true)

  const getData = async () => {
    try {
      setLoading(true)
      const response = await fetch(`https://rickandmortyapi.com/api/character/${id}`)
      const data = await response.json()
      setCharacter(data)
    } catch (error) {
      console.error("Error fetching character:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getData()
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <p className="text-white text-xl">Loading...</p>
      </div>
    )
  }

  if (!character) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <p className="text-white text-xl">Character not found</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 p-8">
      <Link 
        to="/" 
        className="inline-block mb-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        ← Back to Home
      </Link>

      <div className="max-w-2xl mx-auto bg-gray-800 rounded-lg overflow-hidden shadow-2xl">
        <img 
          src={character.image} 
          alt={character.name}
          className="w-full h-96 object-cover"
        />
        
        <div className="p-8">
          <h1 className="text-3xl font-bold text-white mb-6">{character.name}</h1>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-gray-400 font-semibold w-24">Status:</span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                character.status === 'Alive' ? 'bg-green-600 text-white' :
                character.status === 'Dead' ? 'bg-red-600 text-white' :
                'bg-gray-600 text-white'
              }`}>
                {character.status}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-gray-400 font-semibold w-24">Species:</span>
              <span className="text-white">{character.species}</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-gray-400 font-semibold w-24">Gender:</span>
              <span className="text-white">{character.gender}</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-gray-400 font-semibold w-24">Origin:</span>
              <span className="text-white">{character.origin.name}</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-gray-400 font-semibold w-24">Location:</span>
              <span className="text-white">{character.location.name}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}