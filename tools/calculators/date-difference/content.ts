import { defineContent } from '@niftyfix/tool-sdk';

export default defineContent({
  intro:
    'Pick two dates to count the days between them, with the same span in weeks, hours and minutes, and the number of working days after skipping weekends, US federal or UK bank holidays, and any holidays you list. Or pick one date and add or subtract years, months, weeks and days to find the resulting date and its weekday, such as 90 days from today for a notice period or a visa.',
  howTo: [
    'For a difference, choose the from and to dates; tick "Include the end date" to count both days.',
    'Choose the weekend and list any holidays to get working days.',
    'To find a future or past date, choose a start date and add or subtract time.',
  ],
  options: [
    {
      name: 'Include the end date',
      description:
        '1 to 3 January is 2 days apart, but 3 days if you count both ends, as for leave applications, hotel nights and rental periods.',
    },
    {
      name: 'Weekend and holidays',
      description:
        'Working days skip Saturday and Sunday, Sunday only (six-day weeks), or nothing, plus US federal holidays or UK bank holidays for England and Wales (worked out with their substitute days), plus any dates you list.',
    },
  ],
  example: {
    title: 'Example',
    input: '1 January to 31 January 2026, both days included',
    settings: 'Saturday and Sunday off, holiday 2026-01-26',
    output: '31 days; 21 working days',
  },
  limits: [
    'Months added to the 31st land on the last day of shorter months (31 January + 1 month = 28 February).',
    'Public holidays follow the regular rules; one-off holidays, such as a coronation, and state, Scottish or Northern Irish holidays are not included, so add them yourself.',
  ],
  faqs: [
    {
      question: 'How do I calculate the days between two dates in Excel?',
      answer:
        'Subtract them: =B1-A1, or use =DAYS(B1,A1). For working days use =NETWORKDAYS(A1,B1), which skips Saturdays and Sundays and can also take a list of holidays.',
    },
    {
      question: 'How many days are there between two dates?',
      answer:
        'Choose both dates above. The count excludes the end date unless you tick "Include the end date".',
    },
    {
      question: 'How do I find the date 90 days from today?',
      answer:
        'Under "Add or subtract time", keep today as the start date and enter 90 days. The result shows the date and its weekday.',
    },
    {
      question: 'How are working days counted?',
      answer:
        'Every day in the range that is not a weekend day you chose, not a public holiday of the country you picked, and not in your holiday list.',
    },
    {
      question: 'Which holidays are skipped for the US and the UK?',
      answer:
        'US: the 11 federal holidays, moved to Friday or Monday when they fall on a weekend. UK: the 8 bank holidays in England and Wales, with substitute days when Christmas, Boxing Day or New Year fall on a weekend.',
    },
  ],
  variants: [
    {
      slug: 'working-days-calculator',
      preset: 'working-days',
      label: 'Working days',
      h1: 'Working days calculator: business days between two dates',
      seoTitle: 'Working Days Calculator: US and UK holidays, free | NiftyFix',
      seoDescription:
        'Count working days between two dates, skipping weekends and US federal or UK bank holidays, plus your own days off. Free and instant.',
      intro:
        'To count working days between two dates, pick both dates: the tool skips Saturdays and Sundays and, if you choose, US federal holidays or UK bank holidays, and shows the business days left. Add your own days off, or switch to a six-day week.',
      faqs: [
        {
          question: 'How many working days are there in 2026?',
          answer:
            'With Saturday and Sunday off, 2026 has 261 weekdays. Taking out the 11 US federal holidays leaves 250; taking out the 8 bank holidays in England and Wales leaves 253.',
        },
      ],
    },
  ],
});
