import React from 'react'
import { Ticket as TicketType } from '../types/ticket'
import { formatPrice, formatDuration, getConnectionText } from '../utils/helpers'
import './Ticket.css'

interface TicketProps {
    ticket: TicketType;
}

const Ticket: React.FC<TicketProps> = ({ ticket }) => {
    const displayData = {
        price: formatPrice(ticket.price),
        time: `${ticket.time.startTime} – ${ticket.time.endTime}`,
        duration: formatDuration(ticket.duration),
        connectionText: getConnectionText(ticket.connectionAmount),
        from: ticket.from,
        to: ticket.to,
        company: ticket.company
    };

    const getLogoClass = () => {
        switch (ticket.company) {
            case 'Pobeda': return 'pobeda';
            case 'Red Wings': return 'red-wings';
            case 'S7 Airlines': return 's7-airlines';
            default: return '';
        }
    };

    const getLogoSrc = () => {
        switch (ticket.company) {
            case 'Pobeda': return '/logos/pobeda.png';
            case 'Red Wings': return '/logos/red-wings.png';
            case 'S7 Airlines': return '/logos/s7-airlines.png';
            default: return '/logos/default.png';
        }
    };

    return (
        <div className="ticket-container">
            <div className="ticket-price">{displayData.price}</div>
            <div className="ticket-direction">{displayData.from} → {displayData.to}</div>
            <div className="ticket-time">{displayData.time}</div>
            <div className="ticket-duration-label">В пути</div>
            <div className="ticket-duration">{displayData.duration}</div>
            <div className="ticket-transfers-label">Пересадки</div>
            <div className="ticket-transfers">{displayData.connectionText}</div>
            <div className={`ticket-logo ${getLogoClass()}`}>
                <img src={getLogoSrc()} alt={displayData.company} />
            </div>
        </div>
    );
};

export default Ticket;