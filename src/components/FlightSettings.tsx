import React, { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { toggleCompany, toggleConnection } from '../features/filtersSlice';
import './FlightSettings.css';

interface FlightSettingsProps {
    onToggle?: (isOpen: boolean) => void;
}

const FlightSettings: React.FC<FlightSettingsProps> = ({ onToggle }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 430);
    
    const dispatch = useAppDispatch();
    const companies = useAppSelector((state) => state.filters.companies);
    const connections = useAppSelector((state) => state.filters.connections);
    
    // Отслеживаем изменение размера окна
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 430);
        };
        
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    
    const handleToggle = (e: React.MouseEvent) => {
        e.stopPropagation();
        const newState = !isOpen;
        setIsOpen(newState);
        if (onToggle) onToggle(newState);
    };
    
    const handleOptionClick = (e: React.MouseEvent, type: 'company' | 'connection', value: string | number) => {
        e.stopPropagation();
        if (type === 'company') {
            dispatch(toggleCompany(value as string));
        } else {
            dispatch(toggleConnection(value as number));
        }
    };
    
    const companyOptions = [
        { value: 'Pobeda', label: 'Победа' },
        { value: 'Red Wings', label: 'Red Wings' },
        { value: 'S7 Airlines', label: 'S7 Airlines' },
    ];
    
    const connectionOptions = [
        { value: 0, label: 'Без пересадок' },
        { value: 1, label: '1 пересадка' },
        { value: 2, label: '2 пересадки' },
        { value: 3, label: '3 пересадки' },
    ];

    // Функция для текста в закрытом состоянии
    const getClosedStateText = () => {
        // Для планшета (768px)
        if (!isMobile) {
            if (companies.length === 0 && connections.length === 0) {
                return 'Любая авиакомпания, любое кол-во пересадок';
            }
            
            let text = '';
            
            // Компании
            if (companies.length === 0) {
                text += 'Любая авиакомпания, ';
            } else if (companies.length === 1) {
                const company = companyOptions.find(c => c.value === companies[0]);
                text += `${company?.label}, `;
            } else {
                text += 'Выбрано авиакомпаний: ' + companies.length + ', ';
            }
            
            // Пересадки
            if (connections.length === 0) {
                text += 'любое кол-во пересадок';
            } else if (connections.length === 1) {
                text += 'пересадок: ' + connections[0];
            } else {
                const sortedConnections = [...connections].sort();
                text += 'пересадок: ' + sortedConnections.join(', ');
            }
            
            return text;
        } else {
            // Для мобильного (430px)
            if (companies.length === 0 && connections.length === 0) {
                return 'Любая авиакомпания,пересадок: 0, 1, 2';
            }
            
            let text = '';
            
            // Компании
            if (companies.length === 0) {
                text += 'Любая авиакомпания,';
            } else if (companies.length === 1) {
                const company = companyOptions.find(c => c.value === companies[0]);
                text += `${company?.label},`;
            } else {
                text += 'Выбрано авиакомпаний: ' + companies.length + ',';
            }
            
            // Пересадки
            if (connections.length === 0) {
                text += 'пересадок: 0, 1, 2';
            } else {
                const sortedConnections = [...connections].sort();
                text += 'пересадок: ' + sortedConnections.join(', ');
            }
            
            return text;
        }
    };

    // Функция для текста заголовка в открытом состоянии
    const getOpenHeaderText = () => {
        // Для планшета (768px)
        if (!isMobile) {
            if (companies.length === 0 && connections.length === 0) {
                return 'Любая авиакомпания, любое кол-во пересадок';
            }
            
            let text = '';
            
            // Компании
            if (companies.length === 0) {
                text += 'Любая авиакомпания, ';
            } else if (companies.length === 1) {
                const company = companyOptions.find(c => c.value === companies[0]);
                text += `${company?.label}, `;
            } else {
                text += 'Выбрано авиакомпаний: ' + companies.length + ', ';
            }
            
            // Пересадки
            if (connections.length === 0) {
                text += 'любое кол-во пересадок';
            } else if (connections.length === 1) {
                text += 'пересадок: ' + connections[0];
            } else {
                const sortedConnections = [...connections].sort();
                text += 'пересадок: ' + sortedConnections.join(', ');
            }
            
            return text;
        } else {
            // Для мобильного (430px)
            if (companies.length === 0 && connections.length === 0) {
                return 'Любая авиакомпания,пересадок: 0, 1, 2';
            }
            
            let text = '';
            
            // Компании
            if (companies.length === 0) {
                text += 'Любая авиакомпания,';
            } else if (companies.length === 1) {
                const company = companyOptions.find(c => c.value === companies[0]);
                text += `${company?.label},`;
            } else {
                text += 'Выбрано авиакомпаний: ' + companies.length + ',';
            }
            
            // Пересадки
            if (connections.length === 0) {
                text += 'пересадок: 0, 1, 2';
            } else {
                const sortedConnections = [...connections].sort();
                text += 'пересадок: ' + sortedConnections.join(', ');
            }
            
            return text;
        }
    };

    // ЗАКРЫТОЕ СОСТОЯНИЕ
    if (!isOpen) {
        return (
            <div 
                className="flight-settings-closed" 
                onClick={handleToggle}
            >
                <div className="flight-settings-closed-content">
                    <span className="flight-settings-text">
                        {getClosedStateText()}
                    </span>
                    
                    {/* Для планшета показываем "Открыть настройки" */}
                    {!isMobile && (
                        <span className="flight-settings-open-text">
                            Открыть настройки
                        </span>
                    )}
                    
                    {/* Стрелка всегда справа */}
                    <img 
                        src="/image7.png" 
                        alt="стрелка" 
                        className="flight-settings-arrow"
                    />
                </div>
            </div>
        );
    }
    
    // ОТКРЫТОЕ СОСТОЯНИЕ
    return (
        <div className="flight-settings-open">
            {/* Заголовок с кнопкой закрытия */}
            <div className="flight-settings-header" onClick={handleToggle}>
                <div className="flight-settings-header-left">
                    <span className="flight-settings-header-text">
                        {getOpenHeaderText()}
                    </span>
                </div>
                
                <div className="flight-settings-header-right">
                    {!isMobile && (
                        <span className="flight-settings-open-text">
                            Закрыть настройки
                        </span>
                    )}
                    {/* Стрелка всегда справа */}
                    <img 
                        src="/image7.png" 
                        alt="стрелка" 
                        className="flight-settings-arrow rotated"
                    />
                </div>
            </div>
            
            {/* Контент с фильтрами */}
            <div className="flight-settings-content" onClick={(e) => e.stopPropagation()}>
                {/* CompanyFilter слева */}
                <div className="flight-settings-section companies-section">
                    <h3 className="flight-settings-title">Компании</h3>
                    {companyOptions.map(option => (
                        <div 
                            key={option.value} 
                            className="flight-settings-option"
                            onClick={(e) => handleOptionClick(e, 'company', option.value)}
                        >
                            <div className="flight-settings-checkbox-circle">
                                {companies.includes(option.value) && (
                                    <div className="flight-settings-checkbox-circle-inner" />
                                )}
                            </div>
                            <span className="flight-settings-option-text">
                                {option.label}
                            </span>
                        </div>
                    ))}
                </div>
                
                {/* ConnectionFilter справа */}
                <div className="flight-settings-section connections-section">
                    <h3 className="flight-settings-title">Количество пересадок</h3>
                    {connectionOptions.map(option => (
                        <div 
                            key={option.value} 
                            className="flight-settings-option"
                            onClick={(e) => handleOptionClick(e, 'connection', option.value)}
                        >
                            <div className="flight-settings-checkbox-square">
                                {connections.includes(option.value) && (
                                    <img 
                                        src="/marker2.png" 
                                        alt="✓" 
                                        className="flight-settings-checkmark"
                                    />
                                )}
                            </div>
                            <span className="flight-settings-option-text">
                                {option.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FlightSettings;