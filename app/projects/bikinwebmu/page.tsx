import type { Metadata } from 'next';
import { BikinwebmuCaseStudy } from '@/components/case-study/BikinwebmuCaseStudy';

// --- Metadata ---
export const metadata: Metadata = {
  title: 'bikinwebmu.com case study | yusuf Arif',
  description:
    'How yusuf Arif engineered bikinwebmu.com: an online-store and website platform for Indonesia’s small sellers, with 40 website designs, 7 store designs and 300+ automated tests by December 2026.',
  alternates: { canonical: '/projects/bikinwebmu' },
};

export default function BikinwebmuPage() {
  return <BikinwebmuCaseStudy />;
}
