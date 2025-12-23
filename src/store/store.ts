import { configureStore } from '@reduxjs/toolkit'
import ticketsReducer from '../features/ticketsSlice'
import filtersReducer from '../features/filtersSlice'

export const store = configureStore({
  reducer: {
    tickets: ticketsReducer,
    filters: filtersReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch