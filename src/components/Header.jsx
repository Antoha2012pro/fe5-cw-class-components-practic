import React, { Component } from "react";

export default class Header extends Component {
  render() {
    const { totalPrice, bookingCount, onCartOpen } = this.props;

    return (
      <header className="bg-blue-600 text-white p-6 rounded-xl shadow-lg mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold italic">UkrAir ✈️</h1>
          <p className="text-blue-100 text-sm">Твій надійний авіаперевізник</p>
        </div>
        <div onClick={onCartOpen} className="text-right cursor-pointer">
            <span>🎫 Квитків: {bookingCount} | {totalPrice} грн.</span>
        </div>
      </header>
    );
  }
}
