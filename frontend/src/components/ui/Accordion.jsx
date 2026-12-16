import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { cn } from '../../utils/helpers';

/**
 * Accessible Framer Motion disclosure accordion (Blue theme).
 */
export default function Accordion({ items = [], className = '' }) {
  const [openId, setOpenId] = useState(items[0]?.id ?? null);
  const baseId = useId();

  return (
    <div className={cn('divide-y divide-[#061535]/10', className)}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        const triggerId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div key={item.id} className="py-4">
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-4 py-1 text-left font-semibold text-[#061535] hover:text-[#105991] transition-colors cursor-pointer"
              >
                <span className="text-base sm:text-[17px]">{item.question}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F4F8FC] text-[#105991] transition-transform duration-300',
                    isOpen && 'rotate-45 bg-[#105991] text-white'
                  )}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pt-3 pr-10 text-sm sm:text-[15px] leading-relaxed text-[#061535]/72">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
