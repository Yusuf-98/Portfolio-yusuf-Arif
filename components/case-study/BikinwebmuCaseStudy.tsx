'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { fadeInUp, transitionDelayed } from '@/lib/animations/staggered-item';
import { Container } from '@/components/layout/Container';

// --- Content ---
const stats = [
  { value: '40', label: 'website designs in progress' },
  { value: '5', label: 'website designs live' },
  { value: '7', label: 'online store designs' },
  { value: '300+', label: 'automated tests' },
];

const sections = [
  {
    title: 'The problem',
    body: [
      'Indonesian small sellers depend on marketplaces whose fees keep rising, until a seller can keep only about 60% of the listed price. They need their own store and website, but they cannot pay for custom development or monthly platform fees.',
    ],
  },
  {
    title: 'The constraint',
    body: [
      'Marketplace-grade features (checkout, shipping rates, payments, an admin panel) at a running cost close to zero per store, maintainable by one developer as the number of stores and designs grows.',
    ],
  },
];

const built = [
  'A website factory I engineered: every new design is built on shared foundations for API, build, layout and store logic, and goes live in minutes with two commands. Five are already live: equipment rental, architecture studio, spa, beauty salon and restaurant.',
  'One store engine that renders every store design across four price tiers; design and tier are chosen per store at build time, so every design gets every fix at once.',
  'Checkout with Indonesian addresses down to village level, automatic courier rates, bank transfer or QRIS.',
  'A seller admin panel that works from a phone: products, orders, shipping labels, store settings and a hero editor with live preview. Every save rebuilds the store automatically.',
  'Each store runs on the seller’s own Cloudflare account (Pages, D1 SQL, R2 storage), so running costs stay close to zero.',
];

const decisions = [
  {
    title: 'A free shipping-API quota',
    body: 'Cached courier rates and a fallback order flow keep a store taking orders even when the daily quota is used up.',
  },
  {
    title: 'Many designs, one codebase',
    body: 'A single feature table defines the tiers, and a parity test checks that every store design behaves the same.',
  },
  {
    title: 'Safe releases',
    body: 'A stable release branch with one-command rollback, and database migrations that only add, never remove.',
  },
  {
    title: 'Abuse protection',
    body: 'Atomic stock updates, rate limits on orders and shipping checks, and a spam trap on forms.',
  },
];

const quality = [
  'Playwright visual tests build every design with normal, empty and maximum-length content and check it at phone, tablet and desktop widths. The build fails on clipped text, overlap or overflow.',
  'Lint, type check, tests and build run in CI on every push, with a dedicated pipeline for each shipped site.',
];

const gallery = [
  {
    src: '/images/projects/gallery/bikinwebmu/designs.webp',
    width: 1440,
    height: 900,
    alt: 'bikinwebmu.com gallery of store and website designs',
  },
  {
    src: '/images/projects/gallery/bikinwebmu/store-product.webp',
    width: 1440,
    height: 900,
    alt: 'Online store product page',
  },
];

// --- Reveal ---
function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      variants={fadeInUp}
      initial='hidden'
      whileInView='visible'
      viewport={{ once: true, amount: 0.2 }}
      transition={transitionDelayed(delay)}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// --- Section heading ---
function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className='text-xl font-extrabold text-neutral-25 md:text-sec-card-title'>
      {children}
    </h2>
  );
}

// --- Case study ---
export function BikinwebmuCaseStudy() {
  return (
    <main className='w-full max-w-360 mx-auto bg-base-black pt-10 pb-20 md:pt-16 md:pb-30'>
      <Container className='flex flex-col gap-12 md:gap-20'>
        {/* Back */}
        <Link
          href='/#portfolio'
          className='w-fit text-sm font-semibold text-neutral-400 transition-colors hover:text-neutral-25 md:text-md'
        >
          ← Back to projects
        </Link>

        {/* Header */}
        <Reveal className='flex flex-col gap-4 md:gap-6'>
          <span className='text-md font-medium text-primary-200 md:text-sec-label'>
            CASE STUDY
          </span>
          <h1 className='text-display-md font-extrabold text-neutral-25 md:text-sec-title'>
            bikinwebmu.com
          </h1>
          <p className='max-w-200 text-md font-medium text-neutral-400 md:text-sec-body'>
            An online-store and website platform for Indonesia’s small
            sellers, engineered to ship dozens of designs from one monorepo,
            built and run solo.
          </p>
          <div className='flex flex-wrap gap-3 pt-2'>
            <a
              href='https://bikinwebmu.com/desain'
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex h-12 items-center justify-center rounded-full bg-primary-200 px-6 text-sm font-bold text-neutral-950 transition-opacity hover:opacity-90'
            >
              Live demo ↗
            </a>
            <Link
              href='/#contact'
              className='inline-flex h-12 items-center justify-center rounded-full border border-neutral-800 px-6 text-sm font-bold text-neutral-25 transition-colors hover:border-neutral-25'
            >
              Contact me
            </Link>
          </div>
        </Reveal>

        {/* Hero image */}
        <Reveal delay={0.15}>
          <Image
            src='/images/projects/gallery/bikinwebmu/store-home.webp'
            alt='Online store home page'
            width={1440}
            height={900}
            priority
            sizes='(max-width: 1440px) 100vw, 1440px'
            className='w-full rounded-2xl md:rounded-[20px]'
          />
        </Reveal>

        {/* Stats */}
        <Reveal className='flex flex-col gap-4 md:gap-6'>
          <span className='text-sm font-medium text-neutral-400 md:text-md'>
            By December 2026
          </span>
          <ul className='grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5'>
            {stats.map((stat) => (
              <li
                key={stat.label}
                className='flex flex-col gap-1 rounded-2xl border border-neutral-800 p-4 md:p-6'
              >
                <span className='text-display-md font-extrabold text-primary-200 md:text-sec-title'>
                  {stat.value}
                </span>
                <span className='text-sm text-neutral-400 md:text-body-responsive'>
                  {stat.label}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Problem and constraint */}
        <div className='grid gap-10 md:grid-cols-2 md:gap-12'>
          {sections.map((section, i) => (
            <Reveal key={section.title} delay={i * 0.15} className='flex flex-col gap-3'>
              <SectionTitle>{section.title}</SectionTitle>
              {section.body.map((text) => (
                <p key={text} className='text-md text-neutral-400 md:text-sec-body'>
                  {text}
                </p>
              ))}
            </Reveal>
          ))}
        </div>

        {/* What I built */}
        <Reveal className='flex flex-col gap-4 md:gap-6'>
          <SectionTitle>What I built</SectionTitle>
          <ul className='flex flex-col gap-3'>
            {built.map((item) => (
              <li
                key={item}
                className='flex gap-3 text-md text-neutral-400 md:text-sec-body'
              >
                <span aria-hidden className='text-primary-200'>
                  —
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Gallery */}
        <div className='grid gap-5 md:grid-cols-2'>
          {gallery.map((image, i) => (
            <Reveal key={image.src} delay={i * 0.15}>
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes='(max-width: 768px) 100vw, 50vw'
                className='w-full rounded-2xl md:rounded-[20px]'
              />
            </Reveal>
          ))}
        </div>

        {/* Key decisions */}
        <Reveal className='flex flex-col gap-4 md:gap-6'>
          <SectionTitle>Key decisions</SectionTitle>
          <ul className='grid gap-3 md:grid-cols-2 md:gap-5'>
            {decisions.map((item) => (
              <li
                key={item.title}
                className='flex flex-col gap-2 rounded-2xl border border-neutral-800 p-4 md:p-6'
              >
                <span className='font-bold text-neutral-25 text-md md:text-title-responsive'>
                  {item.title}
                </span>
                <span className='text-sm text-neutral-400 md:text-body-responsive'>
                  {item.body}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Quality */}
        <Reveal className='flex flex-col gap-4 md:gap-6'>
          <SectionTitle>Quality</SectionTitle>
          <ul className='flex flex-col gap-3'>
            {quality.map((item) => (
              <li
                key={item}
                className='flex gap-3 text-md text-neutral-400 md:text-sec-body'
              >
                <span aria-hidden className='text-primary-200'>
                  —
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Status */}
        <Reveal className='flex flex-col gap-4 rounded-2xl border border-neutral-800 p-6 md:p-10'>
          <SectionTitle>Live in production</SectionTitle>
          <p className='text-md text-neutral-400 md:text-sec-body'>
            The code is private because it is a commercial product. I’m happy
            to walk you through it on a call.
          </p>
          <div className='flex flex-wrap gap-3 pt-2'>
            <Link
              href='/#contact'
              className='inline-flex h-12 items-center justify-center rounded-full bg-primary-200 px-6 text-sm font-bold text-neutral-950 transition-opacity hover:opacity-90'
            >
              Book a walkthrough
            </Link>
            <a
              href='https://bikinwebmu.com/desain'
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex h-12 items-center justify-center rounded-full border border-neutral-800 px-6 text-sm font-bold text-neutral-25 transition-colors hover:border-neutral-25'
            >
              Live demo ↗
            </a>
          </div>
        </Reveal>
      </Container>
    </main>
  );
}
