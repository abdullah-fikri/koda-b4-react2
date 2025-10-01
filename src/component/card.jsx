/**
 * 
 * @param {object} props
 * @param {string} props.img - URL image
 * @param {string} props.name - name from API 
 * 
 * @returns 
 */

export function Card({ img, name }) {
    return (
      <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl">
        <img 
          src={img}
          alt={name} 
          className="w-full h-[250px] object-cover"
        />
        <div className="p-4">
          <h3 className="text-white text-lg font-semibold text-center">
            {name}
          </h3>
        </div>
      </div>
    )
  }