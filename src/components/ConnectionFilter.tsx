import React from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { toggleConnection } from '../features/filtersSlice'
import './ConnectionFilter.css'

const ConnectionFilter: React.FC = () => {
    const dispatch = useAppDispatch()
    const connections = useAppSelector((state) => state.filters.connections)
    
    const options = [
        { value: 0, label: 'Без пересадок' },
        { value: 1, label: '1 пересадка' },
        { value: 2, label: '2 пересадки' },
        { value: 3, label: '3 пересадки' },
    ]

    return (
        <div className="connection-filter-container">
            <div className="connection-title">
                Количество пересадок
            </div>
            
            {options.map(option => (
                <div 
                    key={option.value} 
                    className="connection-option"
                    onClick={() => dispatch(toggleConnection(option.value))}
                >
                    <div className="connection-checkbox">
                        {connections.includes(option.value) && (
                            <img 
                                src="/marker.png" 
                                alt="✓" 
                                className="connection-checkmark"
                            />
                        )}
                    </div>
                    <span className="connection-label">
                        {option.label}
                    </span>
                </div>
            ))}
        </div>
    )
}

export default ConnectionFilter