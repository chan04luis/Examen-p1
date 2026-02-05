"use client"

import { Pokemon, TYPE_COLORS, TYPE_NAMES_ES } from "@/lib/pokemon-types"

interface PokemonCardProps {
  pokemon: Pokemon
}

export function PokemonCard({ pokemon }: PokemonCardProps) {
  const formatId = (id: number) => `#${String(id).padStart(3, "0")}`
  const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1)

  const primaryType = pokemon.types[0]
  const primaryColor = TYPE_COLORS[primaryType]?.bg || "#78909C"

  return (
    <article className="md-pokemon-card">
      <div
        className="md-pokemon-card-header"
        style={{ backgroundColor: primaryColor }}
      >
        <span className="md-pokemon-id">{formatId(pokemon.id)}</span>
        <div className="md-pokemon-image-wrapper">
          <img
            src={pokemon.image || "/placeholder.svg"}
            alt={pokemon.name}
            className="md-pokemon-image"
            loading="lazy"
          />
        </div>
      </div>
      <div className="md-pokemon-card-content">
        <h3 className="md-pokemon-name">{capitalize(pokemon.name)}</h3>
        <div className="md-pokemon-types">
          {pokemon.types.map((type) => (
            <span
              key={type}
              className="md-type-chip"
              style={{
                backgroundColor: TYPE_COLORS[type]?.bg || "#78909C",
                color: TYPE_COLORS[type]?.text || "#fff",
              }}
            >
              {TYPE_NAMES_ES[type] || capitalize(type)}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}
