import React from 'react';
import { useRouter } from 'next/router';
import Logo from '../components/Logo';
import Footer from '../components/Footer';

const OhmieConcierge: React.FC = () => {
    const router = useRouter();

    return (
        <div className="min-h-screen bg-white text-neutral-900 selection:bg-[#ed155d] selection:text-white">
            {/* Navigation */}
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

            <main className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row items-center gap-12 mb-24">
                    <div className="flex-1">
                        <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-none mb-8">
                            OHMIE <br />
                            <span className="text-[#ed155d]">CONCIERGE.</span>
                        </h1>
                        <p className="text-xl text-neutral-500 font-light leading-relaxed max-w-xl mb-10">
                            A dedicated lifestyle management service for your home. From priority scheduling to curated home upgrades,
                            Ohmie Concierge ensures your sanctuary remains effortless.
                        </p>
                        <button className="px-10 py-4 bg-neutral-900 text-white rounded-full font-bold hover:bg-[#ed155d] transition-colors">
                            Join Waitlist
                        </button>
                    </div>
                    <div className="flex-1 relative">
                        <div className="w-full aspect-square bg-neutral-100 rounded-[3rem] animate-pulse"></div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { title: "Priority Access", desc: "Skip the queue with 24/7 dedicated support line." },
                        { title: "Seasonal Maintenance", desc: "Automated check-ups for all your premium appliances." },
                        { title: "Curated Upgrades", desc: "Exclusive access to the latest smart home technologies." }
                    ].map((feature, i) => (
                        <div key={i} className="p-8 border border-neutral-100 rounded-3xl hover:border-[#ed155d]/30 transition-colors">
                            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-neutral-500">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default OhmieConcierge;

