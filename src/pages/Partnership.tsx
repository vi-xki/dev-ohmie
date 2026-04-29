import React from 'react';
import { useRouter } from 'next/router';
import Logo from '../components/Logo';
import Footer from '../components/Footer';

const Partnership: React.FC = () => {
    const router = useRouter();

    return (
        <div className="min-h-screen bg-white text-neutral-900 selection:bg-[#ed155d] selection:text-white">
            <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-full max-w-fit px-6">
                <div className="flex items-center bg-white/80 backdrop-blur-xl border border-neutral-200/60 py-2.5 px-5 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all">
                    <div className="cursor-pointer" onClick={() => router.push('/')}>
                        <Logo className="h-4" />
                    </div>
                    <div className="w-[1px] h-3.5 bg-neutral-200 mx-4"></div>
                    <button
                        onClick={() => router.push('/')}
                        className="text-[9px] font-black uppercase tracking-[0.2em] text-neutral-400 hover:text-neutral-900 transition-colors"
                    >
                        Home
                    </button>
                </div>
            </nav>

            <main className="pt-32 pb-24 px-6 max-w-5xl mx-auto">
                <div className="mb-20">
                    <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none mb-8 uppercase">
                        Partner With <span className="text-[#ed155d]">Excellence.</span>
                    </h1>
                    <p className="text-xl text-neutral-500 font-light leading-relaxed max-w-3xl">
                        We collaborate with premium real estate developers, property management firms, and appliance manufacturers
                        to deliver unparalleled post-sale support and technical service.
                    </p>
                </div>

                <div className="bg-neutral-50 rounded-[3rem] p-12 md:p-16 border border-neutral-100">
                    <h2 className="text-3xl font-bold mb-8">Inquire for Partnership</h2>
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-neutral-500">Company Name</label>
                                <input type="text" className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-3 focus:outline-none focus:border-[#ed155d]" placeholder="Enter company name" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-neutral-500">Industry</label>
                                <div className="relative">
                                    <select className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-3 appearance-none focus:outline-none focus:border-[#ed155d] pr-10">
                                        <option>Real Estate Development</option>
                                        <option>Appliance Manufacturing</option>
                                        <option>Property Management</option>
                                        <option>Other</option>
                                    </select>
                                    <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-neutral-500">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase tracking-widest text-neutral-500">Message</label>
                            <textarea className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-3 h-32 focus:outline-none focus:border-[#ed155d]" placeholder="How can we collaborate?"></textarea>
                        </div>
                        <button type="button" className="px-12 py-5 bg-[#ed155d] text-white rounded-xl font-bold hover:bg-[#c9124e] transition-colors w-full md:w-auto">
                            Submit Proposal
                        </button>
                    </form>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Partnership;

