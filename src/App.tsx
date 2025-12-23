import React, { useState } from 'react'
import { Provider } from 'react-redux'
import { store } from './store/store'
import Logo from './components/Logo'
import Header from './components/Header'
import ConnectionFilter from './components/ConnectionFilter'
import CompanyFilter from './components/CompanyFilter'
import FlightSettings from './components/FlightSettings'
import SortPanel from './components/SortPanel'
import TicketList from './components/TicketList'
import './App.css'

const App: React.FC = () => {
    const [isFlightSettingsOpen, setIsFlightSettingsOpen] = useState(false);

    return (
        <Provider store={store}>
            <div className="App">
                <main className="app-container">
                    <Logo />
                    <Header />
                    <ConnectionFilter />
                    <CompanyFilter />
                    <FlightSettings onToggle={setIsFlightSettingsOpen} />
                    <SortPanel />
                    <TicketList isFirstTicketHidden={isFlightSettingsOpen} />
                </main>
            </div>
        </Provider>
    )
}

export default App