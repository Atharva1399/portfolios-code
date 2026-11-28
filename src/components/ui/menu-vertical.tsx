import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

export type MenuItem = {
  label: string;
  href: string;
  active?: boolean;
  /** Opens in a new tab as a plain link (files, other sites). */
  external?: boolean;
};

interface MenuVerticalProps {
  menuItems: MenuItem[];
  className?: string;
}

const MotionLink = motion.create(Link);

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * A quiet vertical menu: on hover (and on the current item) a small arrow slides in
 * from the left and the label steps over to make room. Colour comes from the theme.
 */
export const MenuVertical = ({ menuItems = [], className }: MenuVerticalProps) => {
  const reduce = useReducedMotion();

  return (
    <ul className={cn('flex w-fit flex-col gap-1.5', className)}>
      {menuItems.map((item) => {
        const state = item.active ? 'hover' : 'initial';
        const arrow = {
          initial: { x: -6, opacity: 0 },
          hover: { x: 0, opacity: 1 },
        };
        const label = {
          initial: { x: -14 },
          hover: { x: 0 },
        };
        const linkCls = cn(
          'block py-0.5 text-sm transition-colors duration-200',
          item.active ? 'font-semibold text-blue' : 'text-ink-soft group-hover/nav:text-blue',
        );
        const linkProps = {
          variants: label,
          transition: { duration: reduce ? 0 : 0.25, ease },
          className: linkCls,
          'aria-current': item.active ? ('page' as const) : undefined,
        };

        return (
          <motion.li
            key={`${item.href}-${item.label}`}
            className="group/nav flex items-center gap-1"
            initial={state}
            animate={state}
            whileHover="hover"
          >
            <motion.span aria-hidden variants={arrow} transition={{ duration: reduce ? 0 : 0.25, ease }} className="text-blue">
              <ArrowRight strokeWidth={2.5} className="size-3.5" />
            </motion.span>
            {item.external ? (
              <motion.a href={item.href} target="_blank" rel="noopener noreferrer" {...linkProps}>
                {item.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </motion.a>
            ) : (
              <MotionLink to={item.href} {...linkProps}>
                {item.label}
              </MotionLink>
            )}
          </motion.li>
        );
      })}
    </ul>
  );
};

export default MenuVertical;
