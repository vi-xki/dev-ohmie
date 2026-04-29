import React from 'react';
import { useRouter } from 'next/router';
import Logo from '../components/Logo';
import Footer from '../components/Footer';

const DesignStudio: React.FC = () => {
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

            <main className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
                <div className="text-center max-w-4xl mx-auto mb-24">
                    <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-none mb-8">
                        DESIGN <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ed155d] to-purple-600">STUDIO.</span>
                    </h1>
                    <p className="text-xl text-neutral-500 font-light leading-relaxed mb-10">
                        Where engineering meets aesthetics. We collaborate with architects and interior designers to integrate
                        high-performance appliances seamlessly into your living space.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 min-h-[500px]">
                    <div className="bg-neutral-100 rounded-[2rem] p-12 flex flex-col justify-end min-h-[400px]">
                        <h3 className="text-3xl font-black mb-4">Kitchen Integration</h3>
                        <p className="text-neutral-600">Custom paneling and flush-mount installation for a unified aesthetic.</p>
                    </div>
                    <div className="bg-neutral-900 text-white rounded-[2rem] p-12 flex flex-col justify-end min-h-[400px]">
                        <h3 className="text-3xl font-black mb-4">Smart Home Ecosystems</h3>
                        <p className="text-neutral-400">Designing the invisible network that powers your home's intelligence.</p>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default DesignStudio;

