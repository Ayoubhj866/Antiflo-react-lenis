import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const PartnersSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    const partners = [
        { name: 'Spotify', icon: '🎵' },
        { name: 'Webflow', icon: '🌊' },
        { name: 'Adobe', icon: '🎨' },
        { name: 'Figma', icon: '🎯' },
        { name: 'Google', icon: '🔍' },
    ];

    return (
        <section ref={ref} className="py-20 bg-[#1a1a2e]">
            <div className="container mx-auto px-6">
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    className="text-center text-gray-400 mb-12 uppercase tracking-wider text-sm"
                >
                    Used by industry leaders
                </motion.p>

                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-16">
                    {partners.map((partner, index) => (
                        <motion.div
                            key={partner.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.1 }}
                            className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors cursor-pointer"
                        >
                            <span className="text-3xl">{partner.icon}</span>
                            <span className="text-xl font-semibold">{partner.name}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PartnersSection;
