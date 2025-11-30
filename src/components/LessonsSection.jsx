import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const LessonsSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    const lessons = [
        {
            title: 'Principles',
            description: 'Master the 12 principles of animation',
            icon: '📐',
            color: 'from-purple-500 to-pink-500',
        },
        {
            title: 'Basic',
            description: 'Learn fundamental animation techniques',
            icon: '🎨',
            color: 'from-blue-500 to-purple-500',
        },
        {
            title: 'Advanced',
            description: 'Professional-level animation mastery',
            icon: '🚀',
            color: 'from-pink-500 to-purple-600',
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: 'easeOut',
            },
        },
    };

    return (
        <section ref={ref} className="section bg-[#0f0f1a] relative overflow-hidden">
            {/* Background Elements */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
                className="absolute top-0 right-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-20"
            ></motion.div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-6xl font-bold mb-6">
                        <span className="gradient-text">Interactive online</span>
                        <br />
                        lessons at
                        <br />
                        <span className="gradient-text">your pace</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Choose your learning path and progress at your own speed with our comprehensive curriculum
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    className="grid md:grid-cols-3 gap-8"
                >
                    {lessons.map((lesson, index) => (
                        <motion.div
                            key={lesson.title}
                            variants={itemVariants}
                            whileHover={{
                                scale: 1.05,
                                rotateY: 5,
                            }}
                            className="card relative group cursor-pointer"
                        >
                            {/* Gradient Border Effect */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${lesson.color} opacity-0 group-hover:opacity-20 rounded-3xl transition-opacity duration-300`}></div>

                            <div className="relative z-10">
                                {/* Icon */}
                                <motion.div
                                    whileHover={{ rotate: 360 }}
                                    transition={{ duration: 0.6 }}
                                    className="text-6xl mb-6"
                                >
                                    {lesson.icon}
                                </motion.div>

                                {/* Title */}
                                <h3 className="text-2xl font-bold mb-3">{lesson.title}</h3>

                                {/* Description */}
                                <p className="text-gray-400 mb-6">{lesson.description}</p>

                                {/* Features List */}
                                <ul className="space-y-2 mb-6">
                                    {[
                                        'Interactive lessons',
                                        'Hands-on projects',
                                        'Expert feedback',
                                        'Certificate included',
                                    ].map((feature, idx) => (
                                        <motion.li
                                            key={idx}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                                            transition={{ delay: 0.5 + idx * 0.1 }}
                                            className="flex items-center gap-2 text-gray-300"
                                        >
                                            <svg
                                                className="w-5 h-5 text-purple-400"
                                                fill="currentColor"
                                                viewBox="0 0 20 20"
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>
                                            {feature}
                                        </motion.li>
                                    ))}
                                </ul>

                                {/* CTA */}
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-shadow"
                                >
                                    Start Learning
                                </motion.button>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.8 }}
                    className="text-center mt-16"
                >
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="btn btn-primary text-lg px-8 py-4"
                    >
                        Try it for free now
                    </motion.button>
                </motion.div>
            </div>
        </section>
    );
};

export default LessonsSection;
