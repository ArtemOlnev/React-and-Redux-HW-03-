import React from 'react'
import './Logo.css'

const Logo: React.FC = () => {
    return (
        <div className="logo-container">
            <img 
                src="/logo.png" 
                alt="Логотип" 
                className="logo-image"
            />
        </div>
    )
}

export default Logo