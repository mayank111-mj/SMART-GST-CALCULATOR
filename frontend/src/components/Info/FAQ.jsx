import { useState } from 'react';
import { HiChevronDown } from 'react-icons/hi2';
import Card from '../Common/Card';

const FAQ_ITEMS = [
  {
    question: 'What is the difference between CGST and SGST?',
    answer:
      'CGST and SGST are both components of GST applied on intra-state transactions. CGST goes to the Central Government and SGST goes to the State Government. Each is equal to half of the total GST amount.',
  },
  {
    question: 'When is IGST applicable instead of CGST and SGST?',
    answer:
      'IGST is applicable when goods or services are supplied between two different states, or in certain cases like imports. The entire GST amount is collected as IGST instead of being split into CGST and SGST.',
  },
  {
    question: 'What is the difference between exclusive and inclusive GST?',
    answer:
      'In exclusive GST, the entered amount is the base price and GST is added on top. In inclusive GST, the entered amount already includes GST, and the calculator extracts the base amount and tax component from it.',
  },
  {
    question: 'What are the current GST rate slabs in India?',
    answer:
      'India has multiple GST slabs including 0%, 3%, 5%, 12%, 18%, and 28%. Essential goods attract lower rates while luxury and sin goods attract higher rates. Some items are also exempt from GST.',
  },
  {
    question: 'Is this GST calculator accurate for business use?',
    answer:
      'This calculator provides accurate mathematical breakdowns for standard GST calculations. However, for official invoicing and tax filing, always verify with a qualified tax professional and refer to the latest GST notifications.',
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="section-container">
        <div className="mb-10 text-center">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">Common questions about GST in India</p>
        </div>

        <div className="mx-auto max-w-3xl space-y-3">
          {FAQ_ITEMS.map((item, index) => (
            <Card key={index} className="!p-0 overflow-hidden">
              <button
                onClick={() => toggle(index)}
                className="flex w-full items-center justify-between px-6 py-4 text-left transition-colors hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
                aria-expanded={openIndex === index}
              >
                <span className="pr-4 text-sm font-medium text-slate-900 sm:text-base">
                  {item.question}
                </span>
                <HiChevronDown
                  className={`shrink-0 text-slate-400 transition-transform duration-200 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  size={20}
                />
              </button>

              {openIndex === index && (
                <div className="border-t border-slate-100 px-6 py-4">
                  <p className="text-sm leading-relaxed text-slate-600">{item.answer}</p>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
