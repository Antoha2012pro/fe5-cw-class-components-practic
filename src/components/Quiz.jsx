import React, { Component } from 'react'
import { cn } from '../utils/cn';

export default class Quiz extends Component {
    constructor(props) {
        super(props)
        this.state = {
            questions: [
                { id: 1, q: "Яка норма ручної поклажі?", a: "Для економ-класу дозволено 1 місце до 8 кг (55x40x20 см). Для бізнес-класу — 2 місця загальною вагою до 15 кг." },
                { id: 2, q: "Чи можна повернути або обміняти квиток?", a: "Квитки бізнес-класу можна повернути безкоштовно за 24 години до вильоту. Для економ-класу повернення можливе з доплатою." },
                { id: 3, q: "Коли відкривається онлайн-реєстрація?", a: "Онлайн-реєстрація стартує за 36 годин і закривається за 2 години до вильоту вашого рейсу." }
            ],
            openId: null,
        };
    };

    toggleQuestions = (id) => {
        this.setState({ openId: this.state.openId === id ? null : id });
    };



    render() {
        return (
            <div className='bg-white border border-gray-100 rounded-3xl p-6 shadow-sm max-w-4xl mx-auto my-8'>
                <h2 className="text-xl font-black text-slate-900 mb-4 flex items-center gap-2">Дайте відповідь на питання💬</h2>
                <div className="space-y-3">
                    {this.state.questions.map((item) => {
                        const isOpen = this.state.openId === item.id;

                        return (
                            <div key={item.id} className='border-b border-gray-100 last:border-none pb-3 last:pb-0'>
                                <button className='w-full flex justify-between items-center py-3 text-left font-bold text-slate-800 transition-colors hover:text-slate-500 cursor-pointer group' onClick={() => this.toggleQuestions(item.id)}>
                                    <span>{item.q}</span>
                                    <span className={cn(
                                        "text-slate-800 group-hover:text-slate-500 transition-all duration-300",
                                        isOpen ? "rotate-180" : "",

                                    )}>▼</span>
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    };
};
