import React from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { toggleCompany } from '../features/filtersSlice'
import './CompanyFilter.css'

const CompanyFilter: React.FC = () => {
    const dispatch = useAppDispatch()
    const companies = useAppSelector((state) => state.filters.companies)
    
    const options = [
        { value: 'Pobeda', label: 'Победа' },
        { value: 'Red Wings', label: 'Red Wings' },
        { value: 'S7 Airlines', label: 'S7 Airlines' },
    ]

    return (
        <div className="company-filter-container">
            <div className="company-title">
                Компании
            </div>
            
            {options.map(option => (
                <div 
                    key={option.value} 
                    className="company-option"
                    onClick={() => dispatch(toggleCompany(option.value))}
                >
                    <div className="company-checkbox">
                        {companies.includes(option.value) && (
                            <div className="company-checkmark" />
                        )}
                    </div>
                    <span className="company-label">
                        {option.label}
                    </span>
                </div>
            ))}
        </div>
    )
}

export default CompanyFilter