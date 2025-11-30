import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

const StatsSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    const stats = [
        { value: 72, label: 'Lessons', suffix: '' },
        { value: 30, label: 'Hours', suffix: '+' },
        { value: 14, label: 'Weeks', suffix: '' },
        { value: 8, label: 'Students', suffix: 'k+' },
    ];

    return (
        <section ref={ref} className="section bg-[#1a1a2e]">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Everything you need to <span className="gradient-text">succeed</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{ scale: 1.05 }}
                            className="text-center"
                        >
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={isInView ? { opacity: 1 } : {}}
                                transition={{ delay: index * 0.1 + 0.3 }}
                            >
                                <CountUpAnimation
                                    end={stat.value}
                                    suffix={stat.suffix}
                                    isInView={isInView}
                                    delay={index * 0.1}
                                />
                                <p className="text-gray-400 text-lg mt-2">{stat.label}</p>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const CountUpAnimation = ({ end, suffix, isInView, delay }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!isInView) return;

        const timeout = setTimeout(() => {
            let start = 0;
            const duration = 2000;
            const increment = end / (duration / 16);

            const timer = setInterval(() => {
                start += increment;
                if (start >= end) {
                    setCount(end);
                    clearInterval(timer);
                } else {
                    setCount(Math.floor(start));
                }
            }, 16);

            return () => clearInterval(timer);
        }, delay * 1000);

        return () => clearTimeout(timeout);
    }, [isInView, end, delay]);

    return (
        <h3 className="text-5xl md:text-6xl font-bold gradient-text">
            {count}
            {suffix}
        </h3>
    );
};

export default StatsSection;
