"use client"

import { TypeAutocomplete } from "@/components/type-autocomplete"

interface SearchToolbarProps {
  searchText: string
  onSearchTextChange: (value: string) => void
  selectedTypes: string[]
  onSelectedTypesChange: (types: string[]) => void
  isNotOperator: boolean
  onNotOperatorChange: (value: boolean) => void
}

export function SearchToolbar({
  searchText,
  onSearchTextChange,
  selectedTypes,
  onSelectedTypesChange,
  isNotOperator,
  onNotOperatorChange,
}: SearchToolbarProps) {
  return (
    <header className="md-app-bar">
      <div className="md-app-bar-content">
        <h1 className="md-app-title">PokeDex Kanto Tech</h1>
        <p className="md-app-subtitle">Visualizacion de datos biologicos con filtrado logico avanzado</p>
      </div>

      <div className="md-search-container">
        <div className="md-card md-search-card">
          <div className="md-search-grid">
            {/* Campo de busqueda */}
            <div className="md-text-field">
              <label htmlFor="search-input" className="md-text-field-label">
                Buscar Pokemon
              </label>
              <div className="md-text-field-container">
                <span className="md-text-field-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
                  </svg>
                </span>
                <input
                  id="search-input"
                  type="text"
                  className="md-text-field-input"
                  placeholder="Nombre o numero..."
                  value={searchText}
                  onChange={(e) => onSearchTextChange(e.target.value)}
                />
                {searchText && (
                  <button
                    type="button"
                    className="md-text-field-clear"
                    onClick={() => onSearchTextChange("")}
                    aria-label="Limpiar busqueda"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            {/* Autocomplete de tipos */}
            <TypeAutocomplete
              selectedTypes={selectedTypes}
              onSelectedTypesChange={onSelectedTypesChange}
            />

            {/* Switch NOT */}
            <div className="md-switch-field">
              <div className="md-switch-label-group">
                <span className="md-switch-label">Operador NOT</span>
                <span className="md-switch-helper">
                  {isNotOperator ? "Excluir resultados" : "Incluir resultados"}
                </span>
              </div>
              <label className="md-switch">
                <input
                  type="checkbox"
                  checked={isNotOperator}
                  onChange={(e) => onNotOperatorChange(e.target.checked)}
                />
                <span className="md-switch-track">
                  <span className="md-switch-thumb" />
                </span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
