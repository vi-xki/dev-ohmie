import React from 'react';
import { useRouter } from 'next/router';
import Logo from '../components/Logo';
import Footer from '../components/Footer';

const Accessibility: React.FC = () => {
    const router = useRouter();

    return (
        <div className="min-h-screen bg-white text-neutral-900 selection:bg-[#ed155d] selection:text-white">
            <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-full max-w-fit px-6">
                <div className="flex items-center bg-white/80 backdrop-blur-xl border border-neutral-200/60 py-2.5 px-5 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all">
                    <div className="cursor-pointer" onClick={() => router.push('/') }>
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
                <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-12">ACCESSIBILITY <br /><span className="text-[#ed155d]">COMMITMENT.</span></h1>

                <div className="prose prose-neutral prose-lg max-w-none">
                    <p className="lead text-xl text-neutral-500 font-light mb-10">
                        Ohmie is committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone and applying the relevant accessibility standards.
                    </p>

                    <section className="mb-12">
                        <h2 className="text-2xl font-bold mb-4">Conformance Status</h2>
                        <p className="text-neutral-600 mb-4">
                            The Web Content Accessibility Guidelines (WCAG) defines requirements for designers and developers to improve accessibility for people with disabilities. It defines three levels of conformance: Level A, Level AA, and Level AAA. Ohmie is partially conformant with WCAG 2.1 level AA.
                        </p>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-2xl font-bold mb-4">Feedback</h2>
                        <p className="text-neutral-600 mb-4">
                            We welcome your feedback on the accessibility of Ohmie. Please let us know if you encounter accessibility barriers on Ohmie:
                        </p>
                        <ul className="list-none pl-0 space-y-2 text-neutral-600">
                            <li><strong>Phone:</strong> +91 73970 12992</li>
                            <li><strong>E-mail:</strong> support@ohmie.in</li>
                        </ul>
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Accessibility;

