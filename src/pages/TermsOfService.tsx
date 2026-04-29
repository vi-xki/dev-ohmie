import React from 'react';
import { useRouter } from 'next/router';
import Logo from '../components/Logo';
import Footer from '../components/Footer';

const TermsOfService: React.FC = () => {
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

            <main className="pt-32 pb-24 px-6 max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-12">TERMS OF <br /><span className="text-[#ed155d]">SERVICE.</span></h1>

                <div className="prose prose-neutral prose-lg max-w-none">
                    <p className="lead text-xl text-neutral-500 font-light mb-10">
                        Last Updated: October 27, 2024
                    </p>

                    <section className="mb-12">
                        <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
                        <p className="text-neutral-600 mb-4">
                            By accessing or using our services, you agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the service.
                        </p>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-2xl font-bold mb-4">2. Service Modifications</h2>
                        <p className="text-neutral-600 mb-4">
                            Ohmie reserves the right to withdraw or amend our service, and any service or material we provide, in our sole discretion without notice.
                        </p>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-2xl font-bold mb-4">3. Booking & Cancellation</h2>
                        <p className="text-neutral-600 mb-4">
                            Service bookings are subject to technician availability. Cancellations made less than 2 hours before the scheduled time may incur a fee.
                        </p>
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default TermsOfService;

