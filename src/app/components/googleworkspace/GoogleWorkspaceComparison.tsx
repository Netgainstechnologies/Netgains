import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Check, X } from 'lucide-react';

const plans = [
  {
    name: 'Business Starter',
    price: '₹125',
    period: '/user/month',
    popular: false,
    description: 'Essential tools for small teams',
  },
  {
    name: 'Business Standard',
    price: '₹672',
    period: '/user/month',
    popular: true,
    description: 'Enhanced features for growing teams',
  },
  {
    name: 'Business Plus',
    price: '₹1,260',
    period: '/user/month',
    popular: false,
    description: 'Advanced security and controls',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'pricing',
    popular: false,
    description: 'Enterprise-grade solutions',
  },
];

const categories = [
  {
    name: 'Email & Calendar',
    features: [
      {
        name: 'Custom business email',
        values: [true, true, true, true],
      },
      {
        name: 'Gmail storage',
        values: ['30 GB', '2 TB', '5 TB', 'Unlimited'],
      },
      {
        name: 'Google Calendar',
        values: [true, true, true, true],
      },
    ],
  },
  {
    name: 'Storage & Collaboration',
    features: [
      {
        name: 'Drive cloud storage per user',
        values: ['30 GB', '2 TB', '5 TB', 'Unlimited'],
      },
      {
        name: 'Shared drives',
        values: [true, true, true, true],
      },
      {
        name: 'Docs, Sheets, Slides',
        values: [true, true, true, true],
      },
      {
        name: 'Advanced file controls',
        values: [false, true, true, true],
      },
    ],
  },
  {
    name: 'Video Conferencing',
    features: [
      {
        name: 'Google Meet',
        values: [true, true, true, true],
      },
      {
        name: 'Meeting participants',
        values: ['100', '150', '500', '500+'],
      },
      {
        name: 'Meeting recording',
        values: [false, true, true, true],
      },
      {
        name: 'Noise cancellation',
        values: [false, true, true, true],
      },
      {
        name: 'Breakout rooms',
        values: [false, false, true, true],
      },
    ],
  },
  {
    name: 'Security & Admin',
    features: [
      {
        name: 'Two-step verification',
        values: [true, true, true, true],
      },
      {
        name: 'Admin console',
        values: [true, true, true, true],
      },
      {
        name: 'Vault (eDiscovery & retention)',
        values: [false, true, true, true],
      },
      {
        name: 'Advanced endpoint management',
        values: [false, false, true, true],
      },
      {
        name: 'Data loss prevention (DLP)',
        values: [false, false, true, true],
      },
      {
        name: 'Security center',
        values: [false, false, true, true],
      },
    ],
  },
  {
    name: 'Support',
    features: [
      {
        name: 'Standard support',
        values: [true, true, true, true],
      },
      {
        name: 'Enhanced support',
        values: [false, false, true, true],
      },
      {
        name: 'Indian data residency',
        values: [true, true, true, true],
      },
      {
        name: 'Dedicated account manager',
        values: [false, false, false, true],
      },
    ],
  },
];

export function GoogleWorkspaceComparison() {
  return null;
}

export default GoogleWorkspaceComparison;