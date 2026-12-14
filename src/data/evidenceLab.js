
export const SCENARIOS = [
  {
    id: 'outdated', label: 'Outdated source',
    question: 'What is the Friday dispatch summary submission cutoff?',
    topic: 'dispatch', scope: 'Harbor depot', asOf: '2026-11-16',
    documents: [
      { id: 'dispatch-v1', title: 'Friday dispatch summary submission cutoff', topic: 'dispatch', scope: 'Harbor depot', from: '2026-01-01', until: '2026-11-01', excerpt: 'Submit the Friday dispatch summary by 6:00 PM local time.', answer: 'Submit it by 6:00 PM local time.' },
      { id: 'dispatch-v2', title: 'Harbor depot handbook, November revision', topic: 'dispatch', scope: 'Harbor depot', from: '2026-11-01', excerpt: 'On Fridays, the dispatch recap is due at 4:00 PM local time.', answer: 'Submit it by 4:00 PM local time.' },
    ],
  },
  {
    id: 'scope', label: 'Wrong location',
    question: 'What is the standard equipment loan period for the West workshop?',
    topic: 'loans', scope: 'West workshop', asOf: '2026-11-16',
    documents: [
      { id: 'east-loans', title: 'Standard equipment loan period', topic: 'loans', scope: 'East workshop', from: '2026-05-01', excerpt: 'At our workshop, each standard equipment loan runs for 14 days.', answer: 'The standard loan is 14 days.' },
      { id: 'west-loans', title: 'West workshop checkout desk', topic: 'loans', scope: 'West workshop', from: '2026-05-01', excerpt: 'Return borrowed items within 7 calendar days.', answer: 'The standard loan is 7 calendar days.' },
    ],
  },
  {
    id: 'missing', label: 'Missing evidence',
    question: 'Does the North studio accept weekend key pickup?',
    topic: 'key-pickup', scope: 'North studio', asOf: '2026-11-16',
    documents: [
      { id: 'north-return', title: 'North studio weekend key return', topic: 'key-return', scope: 'North studio', from: '2026-04-01', excerpt: 'Weekend key return is available at the North studio drop box.', answer: 'Yes. Weekend service is available at the drop box.' },
      { id: 'north-pickup', title: 'North studio access desk', topic: 'key-pickup', scope: 'North studio', from: '2026-04-01', excerpt: 'Pick up new keys at the access desk. Contact the desk for a schedule.', answer: null },
    ],
  },
]
