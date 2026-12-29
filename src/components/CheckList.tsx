import { Check } from 'lucide-react';
import './ui.css';

interface CheckListProps {
  items: string[];
  tone?: 'light' | 'dark';
}

export function CheckList({ items, tone = 'light' }: CheckListProps) {
  return (
    <ul className={`ec-checklist ec-checklist--${tone}`}>
      {items.map((item) => (
        <li key={item} className="ec-checklist__item">
          <span className="ec-checklist__icon" aria-hidden="true">
            <Check size={13} strokeWidth={2.8} />
          </span>
          <span className="ec-checklist__text">{item}</span>
        </li>
      ))}
    </ul>
  );
}
