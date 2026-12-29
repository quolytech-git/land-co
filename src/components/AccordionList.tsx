import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import type { FaqItem } from '../data/siteData';
import './ui.css';

interface AccordionListProps {
  items: FaqItem[];
  defaultOpenIndex?: number | null;
}

export function AccordionList({
  items,
  defaultOpenIndex = 0,
}: AccordionListProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  return (
    <div className="ec-faq-list">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className={`ec-faq-item ${isOpen ? 'ec-faq-item--open' : ''}`}
          >
            <button
              type="button"
              className="ec-faq-trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
            >
              <span className="ec-faq-trigger__title">{item.question}</span>
              <span className="ec-faq-toggle" aria-hidden="true">
                <Plus size={16} strokeWidth={2.2} />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.44, 0, 0.56, 1] }}
                  style={{ overflow: 'hidden' }}
                >
                  <div className="ec-faq-body">{item.answer}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
