import React, { Component } from "react";
import "./App.css";
import Header from "./components/Header";
import FlightsList from "./components/FlightsList";
import CartModal from "./components/CartModal";
import PromoBanner from "./components/PromoBanner";
import Quiz from "./components/Quiz";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      flights: [
        {
          id: 1,
          from: "Odessa",
          to: "Warsaw",
          basePrice: 5000,
          date: "2026-05-17",
          time: "10:00",
        },
        {
          id: 2,
          from: "London",
          to: "Lviv",
          basePrice: 7000,
          date: "2026-05-14",
          time: "08:00",
        },
        {
          id: 3,
          from: "Florida",
          to: "Cyprus",
          basePrice: 9000,
          date: "2026-06-29",
          time: "04:00",
        },
      ],
      bookings: [],
      isLoading: true,
      isCartOpen: false,
    };
  }

  componentDidMount() {
    setTimeout(() => {
      this.setState({ isLoading: false });
    }, 2000);
  }

  handleBook = (ticket) => {
    const newBooking = {
      ...ticket,
      bookingId: Date.now(),
    };
    this.setState({ bookings: [newBooking, ...this.state.bookings] });
  };

  removeBooking = (id) => {
    this.setState({
      bookings: this.state.bookings.filter((b) => b.bookingId !== id),
    });
  };

  openCartModal = () => {
    this.setState({
      isCartOpen: true
    })
  }

  closeCartModal = () => {
    this.setState({
      isCartOpen: false
    })
  }

  componentDidUpdate(_, prevState) {
    if (prevState !== this.state) {
      console.log(this.state);
      
    }
  }

  render() {
    const { flights, bookings, isLoading } = this.state;
    const totalPrice = bookings.reduce((sum, item) => sum + item.finalPrice, 0);

    if (isLoading) {
      return (
        <div className="flex h-screen items-center justify-center bg-gray-50">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600" />
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gray-50 p-4 md:p-8 text-gray-900">
        <div className="max-w-5xl mx-auto">
          <Header bookingCount={bookings.length} totalPrice={totalPrice} onCartOpen={this.openCartModal} />
          <PromoBanner />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <FlightsList flights={flights} handleBook={(ticket) => this.handleBook(ticket) }/>
          </div>
          <Quiz />
        </div>

        <CartModal isOpen={this.state.isCartOpen} onClose={this.closeCartModal} bookings={bookings}/>
      </div>
    );
  }
}

export default App;
