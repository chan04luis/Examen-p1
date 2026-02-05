"use client"

import { Pokemon } from "@/lib/pokemon-types"
import { PokemonCard } from "./pokemon-card"

interface PokemonGridProps {
  pokemon: Pokemon[]
  isLoading: boolean
  error: string | null
  loadingProgress: number
}

export function PokemonGrid({ pokemon, isLoading, error, loadingProgress }: PokemonGridProps) {
  if (error) {
    return (
      <div className="md-state-container">
        <div className="md-state-card md-state-error">
          <div className="md-state-icon md-error-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
            </svg>
          </div>
          <h2 className="md-state-title">Algo salio mal</h2>
          <p className="md-state-message">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="md-button md-button-primary"
          >
            Reintentar
          </button>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="md-state-container">
        <div className="md-state-card">
          <div className="md-loader">
            <div className="md-loader-spinner" />
          </div>
          <h2 className="md-state-title">Cargando Pokemon</h2>
          <div className="md-progress">
            <div className="md-progress-track">
              <div 
                className="md-progress-bar" 
                style={{ width: `${loadingProgress}%` }}
              />
            </div>
            <span className="md-progress-text">{Math.round(loadingProgress)}%</span>
          </div>
        </div>
      </div>
    )
  }

  if (pokemon.length === 0) {
    return (
      <div className="md-state-container">
        <div className="md-state-card">
          <div className="md-state-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
              <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
            </svg>
          </div>
          <h2 className="md-state-title">No se encontraron Pokemon</h2>
          <p className="md-state-message">Intenta ajustar los filtros de busqueda</p>
        </div>
      </div>
    )
  }

  return (
    <section className="md-grid-section">
      <p className="md-results-count">
        Mostrando <strong>{pokemon.length}</strong> Pokemon
      </p>
      <div className="md-pokemon-grid">
        {pokemon.map((p) => (
          <PokemonCard key={p.id} pokemon={p} />
        ))}
      </div>
    </section>
  )
}
