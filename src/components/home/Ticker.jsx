import { memo } from 'react';
import { TICKER_ITEMS } from '../../data/content';

function Ticker() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="ticker">
      <div className="ticker-inner">
        {items.map((item, i) => (
          <span key={`${item}-${i}`} className="ticker-item">
            {item} <span className="ticker-dot">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default memo(Ticker);
