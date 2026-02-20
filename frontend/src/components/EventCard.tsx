import React, { useMemo, useState } from 'react';
import type { Event } from '../data/events';
import { TicketCounter } from './TicketCounter';

interface Props {
  event: Event;
}

export function EventCard({ event }: Props) {
  const { title, date, venue, category, price } = event;
  const [isHovered, setIsHovered] = useState(false);

  const priceLabel =
    price === 0
      ? 'Free'
      : new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
          maximumFractionDigits: 0,
        }).format(price);

  const priceColor = price === 0 ? '#059669' : '#16a34a';

  const badgeColors = useMemo(() => {
    const normalized = (category ?? '').toLowerCase().trim();

    if (normalized.includes('sport')) return { bg: '#dcfce7', text: '#166534' };
    if (normalized.includes('music') || normalized.includes('concert'))
      return { bg: '#f3e8ff', text: '#6b21a8' };
    if (normalized.includes('food')) return { bg: '#ffedd5', text: '#9a3412' };

    return { bg: '#eef2ff', text: '#3730a3' };
  }, [category]);

  const styles: { [key: string]: React.CSSProperties } = {
    card: {
      width: '100%',
      maxWidth: 460,
      border: '1px solid #e2e8f0',
      padding: 16,
      borderRadius: 12,
      background: '#ffffff',
      color: '#0f172a',
      boxShadow: isHovered
        ? '0 10px 20px rgba(0,0,0,0.12)'
        : '0 2px 8px rgba(0,0,0,0.06)',
      transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
      transition: 'box-shadow 160ms ease, transform 160ms ease',
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: 12,
      marginBottom: 10,
    },
    title: {
      fontSize: 17,
      fontWeight: 700,
      margin: 0,
      lineHeight: 1.35,
      flex: 1,
      wordBreak: 'break-word',
    },
    badge: {
      fontSize: 12,
      color: badgeColors.text,
      background: badgeColors.bg,
      padding: '4px 10px',
      borderRadius: 999,
      fontWeight: 600,
      whiteSpace: 'nowrap',
      flexShrink: 0,
    },
    meta: {
      fontSize: 13,
      color: '#475569',
      margin: '6px 0',
      lineHeight: 1.45,
    },
    footer: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 16,
      marginTop: 14,
      paddingTop: 12,
      borderTop: '1px solid #e2e8f0',
    },
    ticketWrap: {
      display: 'flex',
      alignItems: 'center',
      minHeight: 32,
      flex: 1,
    },
    price: {
      fontWeight: 800,
      color: priceColor,
      fontSize: 18,
      letterSpacing: '-0.2px',
      flexShrink: 0,
    },
  };

  return (
    <article
      style={styles.card}
      aria-label={title}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={styles.header}>
        <h3 style={styles.title}>{title}</h3>
        <span style={styles.badge}>{category}</span>
      </div>

      <div style={styles.meta}>{date}</div>
      <div style={styles.meta}>{venue}</div>

      <div style={styles.footer}>
        <div style={styles.ticketWrap}>
          <TicketCounter eventTitle={title} maxTickets={6} />
        </div>
        <div style={styles.price}>{priceLabel}</div>
      </div>
    </article>
  );
}

export default EventCard;
