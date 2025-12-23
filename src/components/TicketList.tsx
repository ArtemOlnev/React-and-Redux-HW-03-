// TicketList.tsx
import React, { useEffect, useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchTickets, loadMoreTickets } from '../features/ticketsSlice';
import Ticket from './Ticket';
import './TicketList.css';

interface TicketListProps {
    isFirstTicketHidden?: boolean;
}

const TicketList: React.FC<TicketListProps> = ({ 
    isFirstTicketHidden = false
}) => {
    const dispatch = useAppDispatch();
    const { tickets, loading } = useAppSelector((state) => state.tickets);
    const { connections, companies, sortBy } = useAppSelector((state) => state.filters);
    
    useEffect(() => {
        dispatch(fetchTickets());
    }, [dispatch]);
    
    const displayedTickets = useMemo(() => {
        let processedTickets = [...tickets];
        
        if (connections.length > 0) {
            processedTickets = processedTickets.filter(ticket => {
                const connectionValue = ticket.connectionAmount === null ? 0 : ticket.connectionAmount;
                return connections.includes(connectionValue);
            });
        }
        
        if (companies.length > 0) {
            processedTickets = processedTickets.filter(ticket => 
                companies.includes(ticket.company)
            );
        }
        
        processedTickets.sort((a, b) => {
            switch (sortBy) {
                case 'cheapest': return a.price - b.price;
                case 'fastest': return a.duration - b.duration;
                case 'optimal':
                    const scoreA = (a.price / 1000) + (a.duration / 60);
                    const scoreB = (b.price / 1000) + (b.duration / 60);
                    return scoreA - scoreB;
                default: return 0;
            }
        });
        
        return processedTickets;
    }, [tickets, connections, companies, sortBy]);
    
    const handleLoadMore = () => {
        dispatch(loadMoreTickets());
    };
    
    if (loading && tickets.length === 0) {
        return (
            <div className="ticket-list-loading">
                Загрузка билетов...
            </div>
        );
    }
    
    if (displayedTickets.length === 0 && tickets.length > 0) {
        return (
            <div className="ticket-list-empty">
                По выбранным фильтрам билетов не найдено
                <br />
                <button
                    onClick={() => window.location.reload()}
                    className="reset-filters-button"
                >
                    Сбросить фильтры
                </button>
            </div>
        );
    }

    const visibleTickets = isFirstTicketHidden 
        ? displayedTickets.slice(1) 
        : displayedTickets;

    return (
        <div className="ticket-list-wrapper">
            <div className="ticket-list-container">
                {visibleTickets.map((ticket) => (
                    <Ticket key={ticket.id} ticket={ticket} />
                ))}
            </div>
            
            {tickets.length > 0 && (
                <button
                    className="load-more-button"
                    onClick={handleLoadMore}
                    disabled={loading}
                >
                    {loading ? 'Загрузка...' : 'Загрузить еще билеты'}
                </button>
            )}
        </div>
    );
};

export default TicketList;