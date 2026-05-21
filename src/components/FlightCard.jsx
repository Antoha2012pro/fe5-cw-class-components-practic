import React, { Component } from "react";
import { cn } from "../utils/cn";

export default class FlightCard extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isBusiness: false,
    };
  }

  toggleGrade = () => {
    this.setState({
      isBusiness: !this.state.isBusiness,
    });
  };

  render() {
    const { from, to, basePrice, date, time} = this.props.flight;
    const finalPrice = this.state.isBusiness
      ? Math.round(basePrice * 1.8)
      : basePrice;

    return (
      <div className="bg-white border border-gray-200 rounded-2xl p-5 mb-4 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex justify-between items-center mb-4">
          <div>
            <div className="text-sm text-gray-500">
              {date} • {time}
            </div>
            <div className="text-xl font-bold text-gray-800">
              {from} → {to}
            </div>
          </div>
          <div className="text-2xl font-black text-blue-600">{finalPrice}</div>
        </div>
        <div className="flex gap-3 mt-4">
          <button
            className={cn(
              "flex-1 py-2 px-4 rounded-lg font-medium transition-colors",
              this.state.isBusiness
                ? "bg-green-100 text-green-700 border-2 border-green-500"
                : "bg-yellow-900 text-orange-200 border-2 border-yellow-950",
            )}
            onClick={this.toggleGrade}
          >
            {this.state.isBusiness ? "Business 💰" : "Econom 🤡"}
          </button>
          <button
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
            onClick={() =>
              this.props.handleBook({
                ...this.props.flight,
                finalPrice,
                grade: this.state.isBusiness ? "Business" : "Econom",
              })
            }
          >
            Book ticket
          </button>
        </div>
      </div>
    );
  }
}
