import Card from '../Common/Card';
import FormulaCard from './FormulaCard';

const GUIDE_ITEMS = [
  {
    title: 'What is GST?',
    description:
      'Goods and Services Tax (GST) is an indirect tax levied on the supply of goods and services in India. It replaced multiple cascading taxes and unified the tax structure across the country.',
  },
  {
    title: 'CGST',
    description:
      'Central Goods and Services Tax (CGST) is collected by the Central Government on intra-state transactions. It is half of the total GST when goods or services are supplied within the same state.',
  },
  {
    title: 'SGST',
    description:
      'State Goods and Services Tax (SGST) is collected by the State Government on intra-state transactions. Like CGST, it equals half of the total GST for within-state supplies.',
  },
  {
    title: 'IGST',
    description:
      'Integrated Goods and Services Tax (IGST) applies to inter-state transactions. The full GST amount is collected as IGST and later apportioned between the Centre and the destination state.',
  },
];

function GSTGuide() {
  return (
    <section id="gst-guide" className="py-16 sm:py-20">
      <div className="section-container">
        <div className="mb-10 text-center">
          <h2 className="section-title">GST Guide</h2>
          <p className="section-subtitle">
            Understand the basics of GST, CGST, SGST, and IGST
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {GUIDE_ITEMS.map((item) => (
            <Card key={item.title} hover>
              <h3 className="mb-2 text-lg font-semibold text-slate-900">{item.title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{item.description}</p>
            </Card>
          ))}
        </div>

        <div className="mt-8">
          <FormulaCard />
        </div>
      </div>
    </section>
  );
}

export default GSTGuide;
