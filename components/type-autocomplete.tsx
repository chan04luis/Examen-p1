"use client"

import React from "react"

import { useState, useRef, useEffect } from "react"
import { TYPE_NAMES_ES, TYPE_COLORS } from "@/lib/pokemon-types"

interface TypeAutocompleteProps {
  selectedTypes: string[]
  onSelectedTypesChange: (types: string[]) => void
}

const ALL_TYPES = Object.keys(TYPE_NAMES_ES)

export function TypeAutocomplete({
  selectedTypes,
  onSelectedTypesChange,
}: TypeAutocompleteProps) {
  const [inputValue, setInputValue] = useState("")
  const [isOpen, setIsOpen] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const filteredTypes = ALL_TYPES.filter(
    (type) =>
      !selectedTypes.includes(type) &&
      (TYPE_NAMES_ES[type].toLowerCase().includes(inputValue.toLowerCase()) ||
        type.toLowerCase().includes(inputValue.toLowerCase()))
  )

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  useEffect(() => {
    setHighlightedIndex(0)
  }, [inputValue])

  const handleSelectType = (type: string) => {
    onSelectedTypesChange([...selectedTypes, type])
    setInputValue("")
    setIsOpen(false)
    inputRef.current?.focus()
  }

  const handleRemoveType = (type: string) => {
    onSelectedTypesChange(selectedTypes.filter((t) => t !== type))
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setHighlightedIndex((prev) =>
        prev < filteredTypes.length - 1 ? prev + 1 : prev
      )
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : 0))
    } else if (e.key === "Enter" && filteredTypes[highlightedIndex]) {
      e.preventDefault()
      handleSelectType(filteredTypes[highlightedIndex])
    } else if (e.key === "Backspace" && inputValue === "" && selectedTypes.length > 0) {
      handleRemoveType(selectedTypes[selectedTypes.length - 1])
    } else if (e.key === "Escape") {
      setIsOpen(false)
    }
  }

  return (
    <div className="md-autocomplete" ref={containerRef}>
      <label className="md-autocomplete-label">Filtrar por tipos</label>
      <div
        className={`md-autocomplete-field ${isOpen ? "focused" : ""}`}
        onClick={() => inputRef.current?.focus()}
      >
        <div className="md-autocomplete-chips">
          {selectedTypes.map((type) => (
            <span
              key={type}
              className="md-chip"
              style={{
                backgroundColor: TYPE_COLORS[type]?.bg,
                color: TYPE_COLORS[type]?.text,
              }}
            >
              {TYPE_NAMES_ES[type]}
              <button
                type="button"
                className="md-chip-remove"
                onClick={(e) => {
                  e.stopPropagation()
                  handleRemoveType(type)
                }}
                aria-label={`Eliminar ${TYPE_NAMES_ES[type]}`}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                </svg>
              </button>
            </span>
          ))}
          <input
            ref={inputRef}
            type="text"
            className="md-autocomplete-input"
            placeholder={selectedTypes.length === 0 ? "Escribe para buscar tipos..." : ""}
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value)
              setIsOpen(true)
            }}
            onFocus={() => setIsOpen(true)}
            onKeyDown={handleKeyDown}
            aria-label="Buscar tipos de Pokemon"
            aria-expanded={isOpen}
            aria-autocomplete="list"
          />
        </div>
        {selectedTypes.length > 0 && (
          <button
            type="button"
            className="md-clear-all"
            onClick={(e) => {
              e.stopPropagation()
              onSelectedTypesChange([])
            }}
            aria-label="Limpiar todos los tipos"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
            </svg>
          </button>
        )}
      </div>

      {isOpen && filteredTypes.length > 0 && (
        <ul className="md-autocomplete-dropdown" role="listbox">
          {filteredTypes.map((type, index) => (
            <li
              key={type}
              role="option"
              aria-selected={index === highlightedIndex}
              className={`md-autocomplete-option ${index === highlightedIndex ? "highlighted" : ""}`}
              onClick={() => handleSelectType(type)}
              onMouseEnter={() => setHighlightedIndex(index)}
            >
              <span
                className="md-option-dot"
                style={{ backgroundColor: TYPE_COLORS[type]?.bg }}
              />
              <span className="md-option-text">{TYPE_NAMES_ES[type]}</span>
              <span className="md-option-english">({type})</span>
            </li>
          ))}
        </ul>
      )}

      {isOpen && filteredTypes.length === 0 && inputValue && (
        <div className="md-autocomplete-dropdown">
          <div className="md-no-results">No se encontraron tipos</div>
        </div>
      )}
    </div>
  )
}
