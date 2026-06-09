import { memo, useCallback, useState } from 'react';
import { FAQ_ITEMS } from '../../data/content';

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = useCallback((index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  }, []);

  return (
    <section className="faq" id="faq">
      <div className="section-header">
        <span className="section-tag">Questions</span>
        <h2 className="section-title">Frequently Asked</h2>
      </div>
      <div className="faq-inner">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div className={`faq-item${isOpen ? ' open' : ''}`} key={item.q}>
              <button
                type="button"
                className="faq-q"
                onClick={() => toggle(index)}
                aria-expanded={isOpen}
              >
                {item.q}
                <span className="faq-icon">+</span>
              </button>
              <div className="faq-a">{item.a}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default memo(FAQ);
