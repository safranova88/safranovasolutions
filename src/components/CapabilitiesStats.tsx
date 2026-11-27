import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

interface StatItemProps {
  numericValue: number;
  suffix?: string;
  decimals?: number;
  label: string;
  sublabel: string;
  icon: string;
}

const StatCounter: React.FC<StatItemProps> = ({
  numericValue,
  suffix = '',
  decimals = 0,
  label,
  sublabel,
  icon,
}) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const duration = 2000; // 2 seconds count up

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out quad
      const easedProgress = 1 - (1 - progress) * (1 - progress);
      const current = easedProgress * numericValue;
      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(numericValue);
      }
    };

    requestAnimationFrame(step);
  }, [isInView, numericValue]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="bg-surface-container-lowest p-6 sm:p-8 rounded-2xl border border-outline-variant/80 shadow-md hover:shadow-xl transition-all duration-300 space-y-2 relative overflow-hidden group hover:border-secondary/40 flex flex-col items-center justify-center text-center"
    >
      {/* Top Accent Gradient Line on hover */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-secondary to-brand-cyan scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />

      {/* Icon Badge */}
      <div className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center mb-2 group-hover:scale-110 group-hover:bg-secondary group-hover:text-white transition-all duration-300 shadow-sm">
        <span className="material-symbols-outlined text-2xl">{icon}</span>
      </div>

      {/* Counter Number */}
      <div className="font-headline-lg text-secondary text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
        {decimals > 0 ? count.toFixed(decimals) : Math.floor(count)}
        {suffix}
      </div>

      {/* Main Label */}
      <div className="font-headline-sm text-on-surface text-sm sm:text-base font-bold">
        {label}
      </div>

      {/* Sublabel */}
      <div className="font-body-sm text-on-surface-variant text-xs leading-relaxed">
        {sublabel}
      </div>
    </motion.div>
  );
};

export const CapabilitiesStats: React.FC = () => {
  const stats = [
    {
      numericValue: 250,
      suffix: '+',
      decimals: 0,
      label: 'BIM Projects Executed',
      sublabel: 'LOD 200–500 Multi-Trade BIM',
      icon: 'apartment',
    },
    {
      numericValue: 15,
      suffix: '+',
      decimals: 0,
      label: 'MEP Disciplines Covered',
      sublabel: 'HVAC, Electrical, Plumbing & Fire',
      icon: 'engineering',
    },
    {
      numericValue: 99.8,
      suffix: '%',
      decimals: 1,
      label: 'Clash Resolution Accuracy',
      sublabel: 'Pre-Construction Conflict Clearance',
      icon: 'verified',
    },
    {
      numericValue: 12,
      suffix: '+',
      decimals: 0,
      label: 'Countries Globally Served',
      sublabel: 'International Client Deliveries',
      icon: 'public',
    },
  ];

  return (
    <section className="bg-surface-container/60 py-20 px-space-xl relative overflow-hidden border-y border-outline-variant/40">
      <div className="max-w-7xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto mb-12 space-y-3"
        >
          <span className="text-secondary font-label-lg uppercase tracking-wider font-bold text-xs bg-secondary/10 border border-secondary/20 px-3.5 py-1.5 rounded-full inline-block">
            Proven Track Record
          </span>
          <h2 className="font-headline-lg text-on-surface text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight">
            Engineering Precision <span className="text-secondary">by the Numbers</span>
          </h2>
          <p className="font-body-md text-on-surface-variant max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Delivering measurable accuracy, global code compliance, and proven multidisciplinary engineering outcomes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <StatCounter
              key={idx}
              numericValue={stat.numericValue}
              suffix={stat.suffix}
              decimals={stat.decimals}
              label={stat.label}
              sublabel={stat.sublabel}
              icon={stat.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
