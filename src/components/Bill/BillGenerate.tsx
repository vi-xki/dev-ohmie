import React, { forwardRef } from 'react';
import { BillData } from './mockData';
import { Activity, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';

const BillGenerate = forwardRef<HTMLDivElement, { billData: BillData }>((props, ref) => {
    const {
        invoiceNumber,
        date,
        dueDate,
        customerName,
        customerAddress,
        customerPhone,
        customerEmail,
        items,
        subtotal,
        taxRate,
        taxAmount,
        discount,
        total,
        status,
        notes
    } = props.billData;

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 0
        }).format(amount);
    };

    return (
        <div
            ref={ref}
            className="bg-white p-8 md:p-12 w-full max-w-4xl mx-auto shadow-sm print:shadow-none print:p-0"
            style={{
                minHeight: '297mm', // A4 min height
            }}
        >
            {/* Header */}
            <div className="flex justify-between items-start border-b-2 border-slate-100 pb-8 mb-8">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <div className="bg-[#ed155d] p-2 rounded-lg">
                            <Activity className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold text-slate-800">Ohmie</h1>
                    </div>
                    <p className="text-sm text-slate-500 max-w-xs">
                        Premium Home Appliance Repair & Maintenance Experts
                    </p>
                </div>
                <div className="text-right">
                    <h2 className="text-4xl font-light text-slate-300 mb-2">INVOICE</h2>
                    <p className="text-slate-600 font-medium">#{invoiceNumber}</p>
                </div>
            </div>

            {/* Bill Meta & Customer Info */}
            <div className="grid grid-cols-2 gap-8 mb-12">
                <div className="space-y-4">
                    <div>
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Billed To</h3>
                        <p className="font-semibold text-slate-800 text-lg">{customerName}</p>
                        <div className="text-slate-600 text-sm mt-1 space-y-1">
                            <p className="flex items-start gap-2">
                            <MapPin className="w-4 h-4 shrink-0 mt-1" />
                            <span className="break-words">{customerAddress}</span>
                            </p>
                            <p className="flex items-start gap-2">
                            <Phone className="w-4 h-4 shrink-0 mt-1" />
                            <span>{customerPhone}</span>
                            </p>

                            {/* <p className="flex items-start gap-2">
                            <Mail className="w-4 h-4 shrink-0 mt-1" />
                            <span>{customerEmail}</span>
                            </p> */}
                        </div>
                    </div>
                </div>
                <div className="space-y-4 text-right">
                    <div className="grid grid-cols-2 gap-y-2 text-sm justify-end">
                        <div className="text-slate-500 font-medium">Date:</div>
                        <div className="text-slate-800">{new Date(date).toLocaleDateString('en-GB')}</div>

                        {/* <div className="text-slate-500 font-medium">Due Date:</div>
                        <div className="text-slate-800">{new Date(dueDate).toLocaleDateString('en-GB')}</div> */}

                        <div className="text-slate-500 font-medium">Status:</div>
                        <div className="font-semibold">
                            <span className={`px-2 py-1 rounded text-xs ${status === 'Paid' ? 'bg-green-100 text-green-700' :
                                status === 'Unpaid' ? 'bg-red-100 text-red-700' :
                                    'bg-yellow-100 text-yellow-700'
                                }`}>
                                {status}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="mb-8">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b-2 border-slate-200">
                            <th className="py-3 px-4 text-sm font-semibold text-slate-600 uppercase tracking-wider w-[50%]">Description</th>
                           
                            <th className="py-3 px-4 text-sm font-semibold text-slate-600 uppercase tracking-wider text-right">Amount</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {items.map((item, index) => (
                            <tr key={index} className="group hover:bg-slate-50 transition-colors">
                                <td className="py-4 px-4 text-slate-800 text-sm">{item.description}</td>
                                
                                <td className="py-4 px-4 text-slate-800 text-sm text-right font-medium">{formatCurrency(item.total)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Summary */}
            <div className="flex justify-end mb-12">
                <div className="w-full max-w-xs space-y-3">
                    <div className="flex justify-between text-sm text-slate-600">
                        <span>Subtotal</span>
                        <span className="text-slate-800 font-medium">{formatCurrency(subtotal)}</span>
                    </div>
                    {/* <div className="flex justify-between text-sm text-slate-600">
                        <span>Tax ({taxRate}%)</span>
                        <span className="text-slate-800 font-medium">{formatCurrency(taxAmount)}</span>
                    </div>
                    {discount > 0 && (
                        <div className="flex justify-between text-sm text-green-600">
                            <span>Discount</span>
                            <span className="font-medium">-{formatCurrency(discount)}</span>
                        </div>
                    )} */}
                    <div className="flex justify-between text-lg font-bold border-t-2 border-slate-800 pt-3 text-slate-800">
                        <span>Total</span>
                        <span>{formatCurrency(total)}</span>
                    </div>
                </div>
            </div>

            {/* Notes & Terms */}
            <div className="mb-12">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Notes</h4>
                <p className="text-sm text-slate-600 whitespace-pre-line">{notes}</p>
            </div>

            {/* Warranty Section (Bottom) */}
            <div className="mt-auto bg-slate-50 border border-slate-200 rounded-xl p-6 print:break-inside-avoid">
                <div className="flex items-start gap-4">
                    <div className="bg-[#ed155d]/10 p-3 rounded-full shrink-0">
                        <ShieldCheck className="w-6 h-6 text-[#ed155d]" />
                    </div>
                    <div>
                        <h3 className="text-base font-semibold text-slate-800 mb-1">Ohmie Guarantee & Warranty</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                            All repairs covered under this invoice come with a standard <strong>30-day service warranty</strong>.
                            Parts replaced are subject to the manufacturer's original warranty.
                            If you experience any issues related to the serviced appliance within 30 days, please contact us immediately at <span className="font-medium text-slate-800">+1 (800) Ohmie-HELP</span>.
                        </p>
                    </div>
                </div>
            </div>

            {/* Print Footer */}
            <div className="mt-12 text-center text-xs text-slate-400 hidden print:block border-t border-slate-100 pt-4">
                This is a computer generated invoice and does not require a physical signature.
            </div>
        </div>
    );
});

BillGenerate.displayName = 'BillGenerate';

export default BillGenerate;
