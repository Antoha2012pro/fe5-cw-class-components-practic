import React, { Component } from 'react'

export default class CartModal extends Component {
    render() {
        const { isOpen, onClose, bookings } = this.props

        if (!isOpen) return

        const totalPrice = bookings.reduce((sum, item) => sum + item.finalPrice, 0)

        return (
            <div className='fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn'>
                <div className='bg-white w-full max-w-lg rounded-2xl shadow-2xl flex flex-col min-h-[80vh] overflow-hidden'>
                    <div className='p-6 border-b border-gray-100 flex justify-between items-center bg-slate-50'>
                        <div>
                            <h3 className='text-xl font-bold text-slate-800 flex items-center gap-2'>Ваш електронний гаманець</h3>
                            <p className='text-xs text-gray-500 mt-0.5'>Всі заброньованні квитки в одному місці</p>
                        </div>
                        <button className='text-gray-400 hover:text-gray-600 bg-gray-200/50 hover:bg-gray-200 p-2 rounded-full transition-colors cursor-pointer' onClick={onClose}>X</button>
                    </div>
                    <div className='p-6 overflow-y-auto space-y-4 flex-1'>
                        {bookings.length === 0 ? (
                            <div className='text-center py-12'>
                                <span className='text-5xl block mb-3'>🎫</span>
                                <p className='text-gray-400 italic'>У гаманці поки порожньо</p>
                            </div>
                        ) : (
                            bookings.map(booking => (
                                <div key={booking.bookingId} className='bg-linear-to-r from-blue-50 to-indigo-50 border border-blue-100 p-4 rounded-xl flex justify-between items-center shadow-sm'>
                                    <div>
                                        <span className='text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-600 text-white mr-2'>{booking.grade}</span>|
                                        <div className='font-extrabold text-slate-800 text-base mt-2'>{booking.from} - {booking.to}</div>
                                        <div>📅 {booking.date} - ⏱️ {booking.time}</div>
                                    </div>
                                    <div className='text-right'>
                                        <div className='text-lg font-black text-blue-600'>{booking.finalPrice}₴</div>
                                        <div className='text-[10px] text-green-600 font-semibold mt-1'>✓ Підтверджено</div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        )
    }
}
