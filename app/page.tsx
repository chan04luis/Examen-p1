"use client"

import { useState, useEffect, useMemo } from "react"
import { Pokemon, PokemonListResponse, PokemonDetailResponse } from "@/lib/pokemon-types"
import { SearchToolbar } from "@/components/search-toolbar"
import { PokemonGrid } from "@/components/pokemon-grid"

const POKEMON_COUNT = 999
const BATCH_SIZE = 50

export default function HomePage() {
  const [allPokemon, setAllPokemon] = useState<Pokemon[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [loadingProgress, setLoadingProgress] = useState(0)

  // Filtros
  const [searchText, setSearchText] = useState("")
  const [selectedTypes, setSelectedTypes] = useState<string[]>([])
  const [isNotOperator, setIsNotOperator] = useState(false)

  // Cargar todos los Pokémon al inicio
  useEffect(() => {
    async function fetchAllPokemon() {
      try {
        setIsLoading(true)
        setError(null)

        // 1. Obtener la lista de los primeros 999 Pokémon
        const listResponse = await fetch(
          `https://pokeapi.co/api/v2/pokemon?limit=${POKEMON_COUNT}`
        )

        if (!listResponse.ok) {
          throw new Error("Error al conectar con la PokéAPI")
        }

        const listData: PokemonListResponse = await listResponse.json()
        const pokemonList = listData.results

        // 2. Obtener detalles en lotes para eficiencia
        const allDetails: Pokemon[] = []
        
        for (let i = 0; i < pokemonList.length; i += BATCH_SIZE) {
          const batch = pokemonList.slice(i, i + BATCH_SIZE)
          
          const batchDetails = await Promise.all(
            batch.map(async (pokemon) => {
              try {
                const detailResponse = await fetch(pokemon.url)
                if (!detailResponse.ok) return null
                
                const detail: PokemonDetailResponse = await detailResponse.json()
                
                return {
                  id: detail.id,
                  name: detail.name,
                  image: detail.sprites.other["official-artwork"].front_default || 
                         `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${detail.id}.png`,
                  types: detail.types.map((t) => t.type.name),
                } as Pokemon
              } catch {
                return null
              }
            })
          )

          const validDetails = batchDetails.filter((p): p is Pokemon => p !== null)
          allDetails.push(...validDetails)
          
          // Actualizar progreso
          const progress = Math.min(((i + BATCH_SIZE) / pokemonList.length) * 100, 100)
          setLoadingProgress(progress)
        }

        // Ordenar por ID
        allDetails.sort((a, b) => a.id - b.id)
        setAllPokemon(allDetails)
      } catch (err) {
        setError(
          err instanceof Error 
            ? err.message 
            : "No se pudo cargar la información de los Pokémon. Por favor, verifica tu conexión a internet e intenta de nuevo."
        )
      } finally {
        setIsLoading(false)
      }
    }

    fetchAllPokemon()
  }, [])

  // Filtrar Pokémon basado en los criterios
  const filteredPokemon = useMemo(() => {
    return allPokemon.filter((pokemon) => {
      const searchLower = searchText.toLowerCase().trim()
      const idString = String(pokemon.id)
      const paddedId = String(pokemon.id).padStart(3, "0")

      // Verificar coincidencia de texto (nombre o número)
      const matchesText = searchLower === "" || 
        pokemon.name.toLowerCase().includes(searchLower) ||
        idString.includes(searchLower) ||
        paddedId.includes(searchLower)

      // Verificar coincidencia de tipos (selección múltiple)
      const matchesType = selectedTypes.length === 0 ||
        selectedTypes.some((type) => pokemon.types.includes(type))

      // Aplicar lógica NOT
      if (isNotOperator) {
        // NOT: excluir los que coinciden
        const shouldExcludeByText = searchLower !== "" && (
          pokemon.name.toLowerCase().includes(searchLower) ||
          idString.includes(searchLower) ||
          paddedId.includes(searchLower)
        )
        
        const shouldExcludeByType = selectedTypes.length > 0 &&
          selectedTypes.some((type) => pokemon.types.includes(type))

        // Si hay filtro de texto activo, excluir los que coinciden con texto
        // Si hay filtro de tipo activo, excluir los que coinciden con tipo
        if (searchLower !== "" && selectedTypes.length > 0) {
          // Ambos filtros activos: excluir si coincide con CUALQUIERA
          return !shouldExcludeByText && !shouldExcludeByType
        } else if (searchLower !== "") {
          // Solo filtro de texto: excluir si coincide con texto
          return !shouldExcludeByText
        } else if (selectedTypes.length > 0) {
          // Solo filtro de tipo: excluir si coincide con tipo
          return !shouldExcludeByType
        }
        
        // Sin filtros activos, mostrar todos
        return true
      } else {
        // Modo normal (inclusivo): mostrar los que coinciden
        return matchesText && matchesType
      }
    })
  }, [allPokemon, searchText, selectedTypes, isNotOperator])

  return (
    <main className="pokedex-app">
      <SearchToolbar
        searchText={searchText}
        onSearchTextChange={setSearchText}
        selectedTypes={selectedTypes}
        onSelectedTypesChange={setSelectedTypes}
        isNotOperator={isNotOperator}
        onNotOperatorChange={setIsNotOperator}
      />
      <div className="main-content">
        <PokemonGrid
          pokemon={filteredPokemon}
          isLoading={isLoading}
          error={error}
          loadingProgress={loadingProgress}
        />
      </div>
    </main>
  )
}
