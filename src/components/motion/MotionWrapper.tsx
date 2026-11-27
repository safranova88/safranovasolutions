import React from 'react';
import { motion, type HTMLMotionProps, type Variants } from 'framer-motion';

// Page Transition Component
interface PageTransitionProps {
  children: React.ReactNode;
  className?: string;
}

export const PageTransition: React.FC<PageTransitionProps> = ({
  children,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Section Reveal Component
export type RevealDirection =
  | 'up'
  | 'down'
  | 'left'
  | 'right'
  | 'fade'
  | 'scale'
  | 'scale-up'
  | 'flip-up'
  | 'flip-left'
  | 'flip-right'
  | 'blur-in'
  | 'skew-up'
  | 'diagonal-left'
  | 'diagonal-right';

interface SectionRevealProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
}

export const SectionReveal: React.FC<SectionRevealProps> = ({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.5,
  className = '',
  once = true,
  ...rest
}) => {
  const getVariants = (): Variants => {
    switch (direction) {
      case 'up':
        return {
          hidden: { opacity: 0, y: 32 },
          visible: { opacity: 1, y: 0 },
        };
      case 'down':
        return {
          hidden: { opacity: 0, y: -32 },
          visible: { opacity: 1, y: 0 },
        };
      case 'left':
        return {
          hidden: { opacity: 0, x: -36 },
          visible: { opacity: 1, x: 0 },
        };
      case 'right':
        return {
          hidden: { opacity: 0, x: 36 },
          visible: { opacity: 1, x: 0 },
        };
      case 'scale':
        return {
          hidden: { opacity: 0, scale: 0.93 },
          visible: { opacity: 1, scale: 1 },
        };
      case 'scale-up':
        return {
          hidden: { opacity: 0, scale: 0.86, y: 20 },
          visible: { opacity: 1, scale: 1, y: 0 },
        };
      case 'flip-up':
        return {
          hidden: { opacity: 0, y: 35, rotateX: 12, transformPerspective: 1000 },
          visible: { opacity: 1, y: 0, rotateX: 0, transformPerspective: 1000 },
        };
      case 'flip-left':
        return {
          hidden: { opacity: 0, x: -40, rotateY: -10, transformPerspective: 1000 },
          visible: { opacity: 1, x: 0, rotateY: 0, transformPerspective: 1000 },
        };
      case 'flip-right':
        return {
          hidden: { opacity: 0, x: 40, rotateY: 10, transformPerspective: 1000 },
          visible: { opacity: 1, x: 0, rotateY: 0, transformPerspective: 1000 },
        };
      case 'blur-in':
        return {
          hidden: { opacity: 0, filter: 'blur(10px)', y: 20 },
          visible: { opacity: 1, filter: 'blur(0px)', y: 0 },
        };
      case 'skew-up':
        return {
          hidden: { opacity: 0, y: 35, skewY: 2 },
          visible: { opacity: 1, y: 0, skewY: 0 },
        };
      case 'diagonal-left':
        return {
          hidden: { opacity: 0, x: -35, y: -25 },
          visible: { opacity: 1, x: 0, y: 0 },
        };
      case 'diagonal-right':
        return {
          hidden: { opacity: 0, x: 35, y: 25 },
          visible: { opacity: 1, x: 0, y: 0 },
        };
      case 'fade':
      default:
        return {
          hidden: { opacity: 0 },
          visible: { opacity: 1 },
        };
    }
  };

  return (
    <motion.div
      variants={getVariants()}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-40px' }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

// Stagger Container Component for grids of cards
interface StaggerContainerProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  staggerChildren?: number;
  delayChildren?: number;
  className?: string;
  once?: boolean;
}

export const StaggerContainer: React.FC<StaggerContainerProps> = ({
  children,
  staggerChildren = 0.1,
  delayChildren = 0.05,
  className = '',
  once = true,
  ...rest
}) => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-40px' }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

// Stagger Item Component for child cards inside a StaggerContainer
interface StaggerItemProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  yOffset?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale' | 'fade';
}

export const StaggerItem: React.FC<StaggerItemProps> = ({
  children,
  className = '',
  yOffset = 25,
  direction = 'up',
  ...rest
}) => {
  const getVariants = (): Variants => {
    switch (direction) {
      case 'left':
        return {
          hidden: { opacity: 0, x: -28 },
          visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
        };
      case 'right':
        return {
          hidden: { opacity: 0, x: 28 },
          visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
        };
      case 'down':
        return {
          hidden: { opacity: 0, y: -24 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
        };
      case 'scale':
        return {
          hidden: { opacity: 0, scale: 0.92 },
          visible: { opacity: 1, scale: 1, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } },
        };
      case 'fade':
        return {
          hidden: { opacity: 0 },
          visible: { opacity: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
        };
      case 'up':
      default:
        return {
          hidden: { opacity: 0, y: yOffset },
          visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
        };
    }
  };

  return (
    <motion.div variants={getVariants()} className={className} {...rest}>
      {children}
    </motion.div>
  );
};

// Interactive Hover Card with subtle elevation and spring motion
interface HoverCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  yLift?: number;
  scaleHover?: number;
}

export const HoverCard: React.FC<HoverCardProps> = ({
  children,
  className = '',
  yLift = -6,
  scaleHover,
  ...rest
}) => {
  return (
    <motion.div
      whileHover={{
        y: yLift,
        scale: scaleHover || 1,
        transition: { duration: 0.22, ease: 'easeOut' },
      }}
      whileTap={{ scale: 0.99 }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
};

// Floating / Pulsing Badge Component
interface PulseBadgeProps {
  children: React.ReactNode;
  className?: string;
}

export const PulseBadge: React.FC<PulseBadgeProps> = ({
  children,
  className = '',
}) => {
  return (
    <motion.div
      animate={{ scale: [1, 1.03, 1] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      className={`inline-flex items-center ${className}`}
    >
      {children}
    </motion.div>
  );
};

// MotionSection Component for animated page sections
interface MotionSectionProps extends HTMLMotionProps<'section'> {
  children: React.ReactNode;
  delay?: number;
  direction?: RevealDirection;
  className?: string;
}

export const MotionSection: React.FC<MotionSectionProps> = ({
  children,
  delay = 0,
  direction = 'up',
  className = '',
  ...rest
}) => {
  const getVariants = (): Variants => {
    switch (direction) {
      case 'fade':
        return { hidden: { opacity: 0 }, visible: { opacity: 1 } };
      case 'left':
        return { hidden: { opacity: 0, x: -38 }, visible: { opacity: 1, x: 0 } };
      case 'right':
        return { hidden: { opacity: 0, x: 38 }, visible: { opacity: 1, x: 0 } };
      case 'down':
        return { hidden: { opacity: 0, y: -35 }, visible: { opacity: 1, y: 0 } };
      case 'scale':
        return { hidden: { opacity: 0, scale: 0.94 }, visible: { opacity: 1, scale: 1 } };
      case 'scale-up':
        return { hidden: { opacity: 0, scale: 0.88, y: 25 }, visible: { opacity: 1, scale: 1, y: 0 } };
      case 'flip-up':
        return {
          hidden: { opacity: 0, y: 40, rotateX: 14, transformPerspective: 1000 },
          visible: { opacity: 1, y: 0, rotateX: 0, transformPerspective: 1000 },
        };
      case 'flip-left':
        return {
          hidden: { opacity: 0, x: -45, rotateY: -10, transformPerspective: 1000 },
          visible: { opacity: 1, x: 0, rotateY: 0, transformPerspective: 1000 },
        };
      case 'flip-right':
        return {
          hidden: { opacity: 0, x: 45, rotateY: 10, transformPerspective: 1000 },
          visible: { opacity: 1, x: 0, rotateY: 0, transformPerspective: 1000 },
        };
      case 'blur-in':
        return {
          hidden: { opacity: 0, filter: 'blur(10px)', y: 25 },
          visible: { opacity: 1, filter: 'blur(0px)', y: 0 },
        };
      case 'skew-up':
        return {
          hidden: { opacity: 0, y: 40, skewY: 2.5 },
          visible: { opacity: 1, y: 0, skewY: 0 },
        };
      case 'diagonal-left':
        return {
          hidden: { opacity: 0, x: -40, y: -25 },
          visible: { opacity: 1, x: 0, y: 0 },
        };
      case 'diagonal-right':
        return {
          hidden: { opacity: 0, x: 40, y: 25 },
          visible: { opacity: 1, x: 0, y: 0 },
        };
      case 'up':
      default:
        return { hidden: { opacity: 0, y: 35 }, visible: { opacity: 1, y: 0 } };
    }
  };

  return (
    <motion.section
      variants={getVariants()}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </motion.section>
  );
};
