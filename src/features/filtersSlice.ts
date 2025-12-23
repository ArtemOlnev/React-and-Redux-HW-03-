import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { SortType } from '../types/ticket'

interface FiltersState {
    connections: number[];
    companies: string[];
    sortBy: SortType;
}

const initialState: FiltersState = {
    connections: [],
    companies: [],
    sortBy: 'cheapest',
}

const filtersSlice = createSlice({
    name: 'filters',
    initialState,
    reducers: {
        toggleConnection: (state, action: PayloadAction<number>) => {
            const index = state.connections.indexOf(action.payload)
            if (index === -1) {
                state.connections.push(action.payload)
            } else {
                state.connections.splice(index, 1)
            }
        },
        toggleCompany: (state, action: PayloadAction<string>) => {
            const index = state.companies.indexOf(action.payload)
            if (index === -1) {
                state.companies.push(action.payload)
            } else {
                state.companies.splice(index, 1)
            }
        },
        setSortBy: (state, action: PayloadAction<SortType>) => {
            state.sortBy = action.payload
        },
    },
})

export const { toggleConnection, toggleCompany, setSortBy } = filtersSlice.actions
export default filtersSlice.reducer