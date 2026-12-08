import Icon from './Icon';
import { whatsappUrl } from '@/lib/whatsapp';

/**
 * WhatsApp CTA. Opens wa.me in a new tab (desktop: WhatsApp Web/app; mobile: the app).
 * @param {{ message?: string, children?: React.ReactNode, variant?: 'solid'|'outline', size?: 'sm'|'lg', block?: boolean, className?: string }} props
 */
export default function WhatsAppButton({ message, children = 'Chat on WhatsApp', variant = 'solid', size, block, className = '' }) {
  const cls = ['btn', variant === 'outline' ? 'btn--wa-outline' : 'btn--wa', size && `btn--${size}`, block && 'btn--block', className]
    .filter(Boolean)
    .join(' ');
  return (
    <a href={whatsappUrl(message)} className={cls} target="_blank" rel="noopener noreferrer">
      <Icon name="whatsapp" />
      <span>{children}</span>
      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
    </a>
  );
}
