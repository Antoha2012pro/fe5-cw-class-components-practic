import React, { Component } from "react";
import { cn } from "../utils/cn";

export default class PromoBanner extends Component {
  constructor(props) {
    super(props);
    this.state = {
      copied: false,
    };
  }

  handleCopy = () => {
    navigator.clipboard.writeText("UkrAir2026");
    this.setState({ copied: true });

    setInterval(() => this.setState({ copied: false }), 3000);
  };

  render() {
    return (
      <div className="bg-linear-to-r from-amber-500 via-orange-600 to-red-600 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden my-6">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="bg-white/20 text-xs uppercase font-black tracking-widest px-3 py-1 rounded-full backdrop-blur-md">Акція сезону</span>
            <h3 className="text-2xl font-black mt-2 tracking-tight">Знижка -15% на всі європейські рейси</h3>
            <p className="">Скопіюй промокод та введи його під час оплати</p>
          </div>
          <button className={cn(
            "w-full md:w-auto font-bold py-3 px-6 rounded-2xl transition-all cursor-pointer shadow-md text-sm active:scale-95",
            this.state.copied ? "bg-green-500 text-white animate-pulse" : "bg-white text-orange-950 hover:bg-orange-50",
          )} onClick={this.handleCopy}>{this.state.copied ? "Скопійовано" : "Копіювати"}</button>
        </div>
      </div>
    );
  }
}
