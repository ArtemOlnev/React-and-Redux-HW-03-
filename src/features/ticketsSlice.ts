// ticketsSlice.ts
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { Ticket } from '../types/ticket'

// ПЕРВЫЕ 3 БИЛЕТА ИЗ ТЗ (всегда)
const initialTicketsFromTZ: Ticket[] = [
    {
        id: 1,
        from: 'SVO',
        to: 'LED',
        company: 'Pobeda',
        price: 12680,
        currency: 'RUB',
        time: { startTime: '12:00', endTime: '16:30' },
        duration: 270,
        date: '2024-01-15',
        connectionAmount: 1
    },
    {
        id: 2,
        from: 'SVO',
        to: 'LED',
        company: 'Red Wings',
        price: 21500,
        currency: 'RUB',
        time: { startTime: '14:00', endTime: '16:00' },
        duration: 120,
        date: '2024-01-15',
        connectionAmount: null
    },
    {
        id: 3,
        from: 'SVO',
        to: 'LED',
        company: 'S7 Airlines',
        price: 29995,
        currency: 'RUB',
        time: { startTime: '04:50', endTime: '13:30' },
        duration: 520,
        date: '2024-01-15',
        connectionAmount: 2
    }
]

// Генератор фейковых билетов (только при нажатии кнопки)
const generateFakeTicket = (baseId: number): Ticket => {
    const companies = ['Pobeda', 'Red Wings', 'S7 Airlines']
    const connections = [null, 0, 1, 2, 3]
    const fromAirports = ['SVO', 'VKO', 'DME', 'LED', 'AER']
    const toAirports = ['LED', 'AER', 'KRR', 'ROV', 'SVO']
    
    const randomCompany = companies[Math.floor(Math.random() * companies.length)]
    const randomConnection = connections[Math.floor(Math.random() * connections.length)]
    const randomFrom = fromAirports[Math.floor(Math.random() * fromAirports.length)]
    const randomTo = toAirports[Math.floor(Math.random() * toAirports.length)]
    
    const startHour = Math.floor(Math.random() * 24)
    const startMinute = Math.floor(Math.random() * 60)
    const durationMinutes = Math.floor(Math.random() * 600) + 60
    
    const endHour = (startHour + Math.floor(durationMinutes / 60)) % 24
    const endMinute = (startMinute + (durationMinutes % 60)) % 60
    
    return {
        id: baseId,
        from: randomFrom,
        to: randomTo,
        company: randomCompany,
        price: Math.floor(Math.random() * 20000) + 10000,
        currency: 'RUB',
        time: {
            startTime: `${startHour.toString().padStart(2, '0')}:${startMinute.toString().padStart(2, '0')}`,
            endTime: `${endHour.toString().padStart(2, '0')}:${endMinute.toString().padStart(2, '0')}`
        },
        duration: durationMinutes,
        date: '2024-01-15',
        connectionAmount: randomConnection
    }
}

export const fetchTickets = createAsyncThunk(
    'tickets/fetchTickets',
    async () => {
        await new Promise(resolve => setTimeout(resolve, 500))
        // ВОЗВРАЩАЕМ ТОЛЬКО ПЕРВЫЕ 3 БИЛЕТА ИЗ ТЗ
        return [...initialTicketsFromTZ]
    }
)

export const loadMoreTickets = createAsyncThunk(
    'tickets/loadMoreTickets',
    async (_, { getState }) => {
        await new Promise(resolve => setTimeout(resolve, 500))
        
        const state = getState() as { tickets: TicketsState }
        const currentTickets = state.tickets.tickets
        const nextId = currentTickets.length + 1
        
        // ГЕНЕРИРУЕМ 3 ФЕЙКОВЫХ БИЛЕТА ПРИ КАЖДОМ НАЖАТИИ
        const fakeTickets = []
        for (let i = 0; i < 3; i++) {
            fakeTickets.push(generateFakeTicket(nextId + i))
        }
        
        return [...currentTickets, ...fakeTickets]
    }
)

interface TicketsState {
    tickets: Ticket[];          // ВСЕ загруженные билеты (включая новые)
    loading: boolean;
    error: string | null;
    loadedCount: number; // Сколько раз нажали "Загрузить еще"
}

const initialState: TicketsState = {
    tickets: [],
    loading: false,
    error: null,
    loadedCount: 0
};

const ticketsSlice = createSlice({
    name: 'tickets',
    initialState,
    reducers: {
        // Удаляем setDisplayedTickets - теперь фильтрация в компоненте
        resetTickets: (state) => {
            state.tickets = []
            state.loadedCount = 0
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchTickets.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(fetchTickets.fulfilled, (state, action) => {
                state.loading = false
                state.tickets = action.payload
                state.loadedCount = 0
            })
            .addCase(fetchTickets.rejected, (state) => {
                state.loading = false
                state.error = 'Ошибка загрузки билетов'
            })
            .addCase(loadMoreTickets.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(loadMoreTickets.fulfilled, (state, action) => {
                state.loading = false
                state.tickets = action.payload // Обновляем ВСЕ билеты
                // НЕ обновляем displayedTickets здесь - их обновит фильтрация в TicketList
                state.loadedCount += 1
            })
            .addCase(loadMoreTickets.rejected, (state) => {
                state.loading = false
                state.error = 'Ошибка загрузки дополнительных билетов'
            })
    },
})

export const { resetTickets } = ticketsSlice.actions
export default ticketsSlice.reducer