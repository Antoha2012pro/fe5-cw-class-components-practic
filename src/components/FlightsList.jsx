import React, { Component } from 'react'
import FlightCard from './FlightCard'

export default class FlightsList extends Component {
    render() {
        const { flights, handleBook } = this.props

        return (
            <div className='lg:col-span-3'>
                <h2 className='text-2xl font-bold mb-6 flex items-center'>Горячі пропозиції!</h2>
                {flights.map(flight => (
                    <FlightCard key={flight.id} flight={flight} handleBook={handleBook} />
                ))}
            </div>
        )
    }
}
