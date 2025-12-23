import React from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { setSortBy } from '../features/filtersSlice'
import { SortType } from '../types/ticket'
import './SortPanel.css'

const SortPanel: React.FC = () => {
    const dispatch = useAppDispatch()
    const sortBy = useAppSelector((state) => state.filters.sortBy)
    
    const options: { value: SortType; label: string }[] = [
        { value: 'cheapest', label: 'Самый дешевый' },
        { value: 'fastest', label: 'Самый быстрый' },
        { value: 'optimal', label: 'Самый оптимальный' },
    ]

    return (
        <div className="sort-panel-container">
            {options.map((option) => (
                <button
                    key={option.value}
                    onClick={() => dispatch(setSortBy(option.value))}
                    className={`sort-panel-button ${sortBy === option.value ? 'active' : ''}`}
                >
                    {option.label}
                </button>
            ))}
        </div>
    )
}

export default SortPanel