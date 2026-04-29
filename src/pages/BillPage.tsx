import React, { useRef } from 'react';
import { useRouter } from 'next/router';
import { useReactToPrint } from 'react-to-print';
import BillGenerate from '../components/Bill/BillGenerate';
import { mockBills } from '../components/Bill/mockData';
import { Download, ArrowLeft, Printer } from 'lucide-react';
import Logo from "../components/Logo";

const BillPage: React.FC = () => {
    const router = useRouter();
    const id = Array.isArray(router.query.id) ? router.query.id[0] : router.query.id;
    const contentRef = useRef<HTMLDivElement>(null);

    // Get bill data based on id, default to VijayKumar if not found
    const billData = id ? mockBills[id] || mockBills.VijayKumar : mockBills.VijayKumar;

    const handlePrint = useReactToPrint({
        contentRef: contentRef,
        documentTitle: `Invoice-${id || 'New'}`,
        onAfterPrint: () => console.log('Successfully printed invoice'),
    });

      const handleBack = () => {
    router.push("/");
  };


    return (
        <div className="min-h-screen bg-slate-50 py-8 font-sans">
            {/* Action Bar (Hidden on Print) */}
            <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-full max-w-fit px-6">
        <div className="flex items-center bg-white/80 backdrop-blur-xl border border-neutral-200/60 py-2.5 px-5 rounded-full shadow-md">
          <div className="cursor-pointer" onClick={handleBack}>
            <Logo className="h-4" />
          </div>
          <div className="w-[1px] h-3.5 bg-neutral-200 mx-4"></div>
          <button
            onClick={handleBack}
            className="text-[9px] font-black uppercase tracking-[0.2em] text-neutral-400 hover:text-neutral-900"
          >
            Home
          </button>
        </div>
      </nav>

            {/* Bill Container */}
            <div className="px-4 overflow-x-auto">
                <div className="max-w-4xl mx-auto bg-white shadow-xl shadow-slate-200/50 rounded-2xl overflow-hidden print:shadow-none print:rounded-none">
                    <BillGenerate ref={contentRef} billData={billData} />
                </div>
            </div>
        </div>
    );
};

export default BillPage;

