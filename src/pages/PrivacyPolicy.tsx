import React from 'react';
import { useRouter } from 'next/router';
import Logo from '../components/Logo';
import Footer from '../components/Footer';

const PrivacyPolicy: React.FC = () => {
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
                <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-12">PRIVACY <br /><span className="text-[#ed155d]">POLICY.</span></h1>

                <div className="prose prose-neutral prose-lg max-w-none">
                    <p className="lead text-xl text-neutral-500 font-light mb-10">
                        Effective Date: October 27, 2024
                    </p>

                    <section className="mb-12">
                        <h2 className="text-2xl font-bold mb-4">1. Information We Collect</h2>
                        <p className="text-neutral-600 mb-4">
                            We collect information you provide directly to us, such as when you request a service, create an account, or communicate with us. This may include your name, email address, phone number, and home address.
                        </p>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-2xl font-bold mb-4">2. How We Use Your Information</h2>
                        <p className="text-neutral-600 mb-4">
                            We use the information we collect to provider, maintain, and improve our services, including to:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-neutral-600">
                            <li>Process transactions and send you related information.</li>
                            <li>Send you technical notices, updates, security alerts, and support messages.</li>
                            <li>Respond to your comments, questions, and requests.</li>
                        </ul>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-2xl font-bold mb-4">3. Data Security</h2>
                        <p className="text-neutral-600 mb-4">
                            We implement reasonable security measures to help protect your personal information from loss, theft, misuse, and unauthorized access.
                        </p>
                    </section>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default PrivacyPolicy;

