import React, { useState } from 'react';

interface TicketCounterProps {
  eventTitle: string;
  maxTickets: number;
}

export function TicketCounter({ eventTitle, maxTickets }: TicketCounterProps) {
  const [count, setCount] = useState<number>(0);

  const increment = () => setCount((c) => Math.min(maxTickets, c + 1));
  const decrement = () => setCount((c) => Math.max(0, c - 1));

  const container: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 10,
    padding: '6px 10px',
    borderRadius: 12,
    border: '1px solid #e2e8f0',
    background: '#ffffff',
  };

  const btnBase: React.CSSProperties = {
    width: 28,
    height: 28,
    borderRadius: 8,
    border: '1px solid #cbd5e1',
    background: '#f8fafc',
    color: '#0f172a',
    display: 'grid',
    placeItems: 'center',
    fontSize: 18,
    fontWeight: 700,
    lineHeight: 1,
    cursor: 'pointer',
    userSelect: 'none',
  };

  const btnDisabled: React.CSSProperties = {
    opacity: 0.45,
    cursor: 'not-allowed',
  };

  const countStyle: React.CSSProperties = {
    minWidth: 20,
    textAlign: 'center',
    fontWeight: 700,
    fontSize: 14,
    color: '#0f172a',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={container}>
        <button
          type="button"
          onClick={decrement}
          disabled={count === 0}
          aria-label="Decrease ticket count"
          style={{ ...btnBase, ...(count === 0 ? btnDisabled : {}) }}
        >
          −
        </button>

        <span style={countStyle}>{count}</span>

        <button
          type="button"
          onClick={increment}
          disabled={count === maxTickets}
          aria-label="Increase ticket count"
          style={{ ...btnBase, ...(count === maxTickets ? btnDisabled : {}) }}
        >
          +
        </button>
      </div>

      {count > 0 && (
        <div style={{ fontSize: 12, color: '#64748b' }}>
          {count} {count === 1 ? 'ticket' : 'tickets'} selected for {eventTitle}.
        </div>
      )}
    </div>
  );
}