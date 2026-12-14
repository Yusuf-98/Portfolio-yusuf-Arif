import type { Metadata } from 'next';
import { BikinwebmuCaseStudy } from '@/components/case-study/BikinwebmuCaseStudy';

// --- Metadata ---
export const metadata: Metadata = {
  title: 'bikinwebmu.com case study | yusuf Arif',
  description:
    'How yusuf Arif engineered bikinwebmu.com: an online-store and website platform for Indonesia’s small sellers, with 7 store designs, 5 live website designs (40 in progress) and 300+ automated tests.',
  alternates: { canonical: '/projects/bikinwebmu' },
};

export default function BikinwebmuPage() {
  return <BikinwebmuCaseStudy />;
}
