export type ReviewTopic =
  | 'quality'
  | 'seller'
  | 'price'
  | 'shipment'
  | 'match';

export type ReviewTab = 'all' | 'media' | 'description';

export interface ProductReviewItem {
  id: string;
  rating: number;
  title: string;
  dateLabel: string;
  userName: string;
  avatar: string;
  helpfulCount: number;
  hasMedia: boolean;
  hasDescription: boolean;
  topics: ReviewTopic[];
}

export const REVIEW_SUMMARY = {
  average: 4.5,
  totalLabel: '1.25k',
  totalCount: 2865,
  distribution: [
    { stars: 5, count: 2823 },
    { stars: 4, count: 38 },
    { stars: 3, count: 4 },
    { stars: 2, count: 0 },
    { stars: 1, count: 0 },
  ],
};

export const REVIEW_TOPICS: ReviewTopic[] = [
  'quality',
  'seller',
  'price',
  'shipment',
  'match',
];

const avatar = (seed: string, color: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="${color}"/><text x="32" y="38" text-anchor="middle" fill="white" font-size="22" font-family="Arial,sans-serif">${seed}</text></svg>`
  )}`;

export const PRODUCT_REVIEWS: ProductReviewItem[] = [
  {
    id: 'rev-1',
    rating: 5,
    title: 'This is amazing product I have.',
    dateLabel: 'July 2, 2020 03:29 PM',
    userName: 'Darrell Steward',
    avatar: avatar('DS', '#4B5563'),
    helpfulCount: 128,
    hasMedia: true,
    hasDescription: true,
    topics: ['quality', 'match'],
  },
  {
    id: 'rev-2',
    rating: 5,
    title: 'This is amazing product I have.',
    dateLabel: 'July 2, 2020 1:04 PM',
    userName: 'Darlene Robertson',
    avatar: avatar('DR', '#6B7280'),
    helpfulCount: 82,
    hasMedia: false,
    hasDescription: true,
    topics: ['quality', 'seller'],
  },
  {
    id: 'rev-3',
    rating: 5,
    title: 'This is amazing product I have.',
    dateLabel: 'June 28, 2020 11:20 AM',
    userName: 'Kathryn Murphy',
    avatar: avatar('KM', '#374151'),
    helpfulCount: 9,
    hasMedia: true,
    hasDescription: false,
    topics: ['shipment', 'price'],
  },
  {
    id: 'rev-4',
    rating: 4,
    title: 'This is amazing product I have.',
    dateLabel: 'June 12, 2020 09:15 AM',
    userName: 'Ronald Richards',
    avatar: avatar('RR', '#1F2937'),
    helpfulCount: 24,
    hasMedia: false,
    hasDescription: true,
    topics: ['quality', 'price'],
  },
  {
    id: 'rev-5',
    rating: 5,
    title: 'This is amazing product I have.',
    dateLabel: 'May 30, 2020 06:42 PM',
    userName: 'Cody Fisher',
    avatar: avatar('CF', '#4B5563'),
    helpfulCount: 41,
    hasMedia: true,
    hasDescription: true,
    topics: ['match', 'seller'],
  },
  {
    id: 'rev-6',
    rating: 3,
    title: 'This is amazing product I have.',
    dateLabel: 'May 18, 2020 02:11 PM',
    userName: 'Jenny Wilson',
    avatar: avatar('JW', '#6B7280'),
    helpfulCount: 5,
    hasMedia: false,
    hasDescription: true,
    topics: ['shipment'],
  },
];


export const REVIEWS_PER_PAGE = 3;
