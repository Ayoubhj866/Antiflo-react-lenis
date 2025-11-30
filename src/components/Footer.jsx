import { motion } from 'framer-motion';

const Footer = () => {
    const footerLinks = {
        Company: ['About', 'Careers', 'Press', 'Blog'],
        Resources: ['Documentation', 'Help Center', 'Community', 'Contact'],
        Legal: ['Privacy', 'Terms', 'Cookie Policy', 'Licenses'],
        Social: ['Twitter', 'LinkedIn', 'Instagram', 'YouTube'],
    };

    return (
        <footer className="bg-[#0a0a14] border-t border-gray-800">
            <div className="container mx-auto px-6 py-12">
                <div className="grid md:grid-cols-5 gap-8 mb-8">
                    {/* Logo & Description */}
                    <div className="md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                                <svg
                                    className="w-6 h-6 text-white"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                                    />
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                </svg>
                            </div>
                            <span className="text-xl font-bold">Antiflo</span>
                        </div>
                        <p className="text-gray-400 text-sm">
                            Learn animation from industry experts
                        </p>
                    </div>

                    {/* Links */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h3 className="font-semibold mb-4 text-white">{category}</h3>
                            <ul className="space-y-2">
                                {links.map((link) => (
                                    <li key={link}>
                                        <motion.a
                                            href={`#${link.toLowerCase()}`}
                                            whileHover={{ x: 5, color: '#a78bfa' }}
                                            className="text-gray-400 hover:text-purple-400 transition-colors text-sm cursor-pointer block"
                                        >
                                            {link}
                                        </motion.a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-400 text-sm">
                        © 2024 Antiflo. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        {['Twitter', 'GitHub', 'LinkedIn'].map((social) => (
                            <motion.a
                                key={social}
                                href={`#${social.toLowerCase()}`}
                                whileHover={{ scale: 1.2, color: '#a78bfa' }}
                                className="text-gray-400 hover:text-purple-400 transition-colors cursor-pointer"
                            >
                                <span className="sr-only">{social}</span>
                                <svg
                                    className="w-6 h-6"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <circle cx="12" cy="12" r="10" />
                                </svg>
                            </motion.a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
