import { defineContent } from '@niftyfix/tool-sdk';

export default defineContent({
  intro:
    'Work out the GST on a price before you quote it, or find how much of a bill is tax. Since 22 September 2025 most goods and services are taxed at 5% or 18%, with 40% for a short list of luxury and sin goods. Choose the rate, enter the price, and see the tax and its CGST and SGST (within a state) or IGST (between states) split. It also works for VAT and sales tax in the UK, EU, US, Canada, Australia, New Zealand, the UAE and South Africa.',
  howTo: [
    'Choose Add GST (your price is before tax) or Remove GST (your price already includes tax).',
    'Enter the price and pick the rate: 5%, 18%, 40%, or Other for any rate.',
    'Choose whether the sale is within a state or between states.',
    'Read the price before GST, the GST amount, the price including GST, and the split.',
    'For a bill with several items, choose Invoice with several items and add each item with its own rate.',
  ],
  options: [
    {
      name: 'Add GST',
      description: 'GST = price × rate ÷ 100, and the total is the price plus GST.',
    },
    {
      name: 'Remove GST',
      description:
        'For a price that already includes GST: price before GST = total × 100 ÷ (100 + rate), and GST is the difference.',
    },
    {
      name: 'Invoice with several items',
      description:
        'Add items with quantity, price before GST and rate (0%, 5%, 18% or 40%). Tax is worked out per line to the paisa and summed by rate, with the total rounded to the nearest rupee and the round-off shown separately.',
    },
    {
      name: 'Country or tax',
      description:
        'India GST, UK VAT, EU VAT for each of the 27 countries, US sales tax by state with your local rate added, Canada GST, HST or PST by province, Australia and New Zealand GST, UAE and South Africa VAT, or any other rate. The page opens on your country when it can tell from your browser.',
    },
    {
      name: 'Within a state or between states',
      description:
        'A sale within one state carries CGST and SGST (or UTGST in a union territory), each half of the rate. A sale from one state to another carries IGST at the full rate.',
    },
  ],
  example: {
    title: 'Example',
    input: '₹1,180, including GST at 18%, sold within Maharashtra',
    settings: 'Remove GST, 18%, within a state',
    output: '₹1,000 before GST, ₹180 GST (₹90 CGST and ₹90 SGST)',
  },
  limits: [
    'The tool does not know which rate applies to your product or service; check its HSN or SAC rate on the GST portal or with your tax adviser.',
    'Compensation cess, TDS and TCS are not included.',
    'Amounts are rounded to the paisa; invoices may round line by line and differ by a paisa or two.',
  ],
  faqs: [
    {
      question: 'How do I calculate GST from a total amount?',
      answer:
        'Divide the total by 1 plus the rate. At 18%, the price before GST is total / 1.18, and the GST is the total minus that. Choose to remove GST and the tool does it for you.',
    },
    {
      question: 'Can I use it for GST in Australia, Canada or New Zealand, or for VAT?',
      answer:
        'Yes. Choose the country: 10% GST in Australia, 15% in New Zealand, GST or HST by province in Canada, UK VAT at 20%, 5% or 0%, or VAT for any EU country. The CGST and SGST split shows only for India.',
    },
    {
      question: 'What are the GST rates now?',
      answer:
        'From 22 September 2025, after the 56th GST Council meeting, the main rates are 5% and 18%, with 40% for items such as tobacco, aerated drinks and bigger cars. Essentials can be exempt. The old 12% and 28% slabs were removed; use Other for older invoices.',
    },
    {
      question: 'Is anything I enter stored?',
      answer: 'No. The calculation runs in your browser, and nothing is sent anywhere.',
    },
  ],
  variants: [
    {
      slug: 'vat-calculator',
      preset: 'vat',
      label: 'VAT calculator',
      h1: 'VAT calculator: add or remove VAT',
      seoTitle: 'VAT Calculator: add or remove VAT, UK 20% and EU rates | NiftyFix',
      seoDescription:
        'Add VAT to a net price or remove VAT from a gross price: UK 20%, 5% and 0%, every EU country, UAE and South Africa. Free, no sign-up.',
      intro:
        'To add VAT, multiply the net price by 1 plus the rate: at 20%, £100 becomes £120. To remove VAT from a gross price, divide by 1.2, so £120 holds £20 of VAT. Enter a price below and pick the rate: UK VAT at 20%, 5% or 0%, the standard rate of any EU country, or UAE and South Africa VAT.',
      faqs: [
        {
          question: 'How do I remove VAT from a price?',
          answer:
            'Divide the price by 1 plus the VAT rate. At 20%, £240 / 1.2 = £200 before VAT, so the VAT is £40. Taking 20% off £240 would wrongly give £48.',
        },
        {
          question: 'What are the UK VAT rates?',
          answer:
            "The standard rate is 20%, the reduced rate 5% (for example home energy and child car seats) and the zero rate 0% (most food and children's clothes), as listed on gov.uk.",
        },
        {
          question: 'What is the VAT rate in Ireland, Germany or France?',
          answer:
            'The standard rates are 23% in Ireland, 19% in Germany and 20% in France. Choose EU VAT and the country to use its standard rate; reduced rates vary by product, so use Other for those.',
        },
      ],
    },
    {
      slug: 'sales-tax-calculator',
      preset: 'sales-tax',
      label: 'Sales tax calculator',
      h1: 'Sales tax calculator: by state, add or remove tax',
      seoTitle: 'Sales Tax Calculator: by state, reverse sales tax | NiftyFix',
      seoDescription:
        'Work out sales tax with your state rate plus local tax, or take tax out of a total. All 50 states and DC, and Canada GST, HST and PST.',
      intro:
        'To find sales tax, multiply the price by the rate: $100 at 8.25% carries $8.25 of tax, $108.25 in total. Choose your state to start from its state rate, add your city and county rate, and see the tax and the total. Switch to remove to find the price before tax inside a receipt total.',
      faqs: [
        {
          question: 'How do I calculate sales tax backwards from a total?',
          answer:
            'Divide the total by 1 plus the rate. A $108 receipt at 8% is $108 / 1.08 = $100 before tax, with $8 of tax. Choose Remove sales tax and the tool does it for you.',
        },
        {
          question: 'Why is my receipt rate higher than the state rate?',
          answer:
            'Most states let cities and counties add their own sales tax, so the rate you pay depends on the address. Add your local rate in the local sales tax box; the state rates here are those in effect on 1 July 2026.',
        },
        {
          question: 'Which states have no sales tax?',
          answer:
            'Alaska, Delaware, Montana, New Hampshire and Oregon have no state sales tax. Some Alaska towns charge a local one.',
        },
      ],
    },
    {
      slug: 'gst-invoice-calculator',
      preset: 'invoice',
      label: 'Invoice',
      h1: 'GST invoice calculator for several items',
      seoTitle: 'GST invoice calculator: several items, round off | NiftyFix',
      seoDescription:
        'Work out GST for an invoice with several items at different rates: rate-wise taxable value, CGST, SGST or IGST, round off and total. Free.',
      intro:
        'A real invoice mixes items at different GST rates. Add each item with its quantity, price and rate; the tool works out tax line by line, sums it by rate as invoices and GST returns group it, and rounds the total to the nearest rupee with a separate round-off line.',
      faqs: [
        {
          question: 'Why is there a round-off line?',
          answer:
            'Invoice totals are usually rounded to the nearest rupee. Showing the difference (up to 50 paise either way) as its own line keeps the taxable value and tax exact, so the figures match your returns.',
        },
      ],
    },
    {
      slug: 'reverse-gst-calculator',
      preset: 'remove',
      label: 'Remove GST',
      h1: 'Reverse GST calculator: remove GST from a price',
      seoTitle: 'Reverse GST calculator: GST from inclusive price, free | NiftyFix',
      seoDescription:
        'Find the price before GST and the GST amount from a GST-inclusive total, at 5%, 18%, 40% or any rate, with the CGST and SGST split.',
      intro:
        'Have a total that already includes GST, such as a bill or an MRP? This page opens on Remove GST: enter the total and the rate to see the price before tax and the GST inside it.',
      faqs: [
        {
          question: 'Why is 18% of the total not the GST?',
          answer:
            'The 18% applies to the price before tax, not to the total. On ₹1,180 including 18% GST, the tax is ₹180 (18% of ₹1,000), while 18% of ₹1,180 would wrongly give ₹212.40.',
        },
      ],
    },
  ],
});
