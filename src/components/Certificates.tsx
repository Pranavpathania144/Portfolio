import { useState } from 'react';
import { CERTIFICATES, Certificate, CertificateCategory } from '../data/certificates';
import SectionHeading from './SectionHeading';
import CertificateCard from './CertificateCard';

interface CertificatesProps {
  onSelectCertificate: (certificate: Certificate) => void;
}

const CATEGORIES: CertificateCategory[] = [
  'All',
  'Data Analytics',
  'Power BI & Tableau',
  'Python & SQL',
  'AI & Data Science',
];

export default function Certificates({ onSelectCertificate }: CertificatesProps) {
  const [activeCategory, setActiveCategory] = useState<CertificateCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === activeCategory);

  return (
    <section
      id="certificates"
      className="py-16 md:py-24 bg-white dark:bg-[#131D2E] border-b border-[#E2E8F0] dark:border-[#25354A]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Credentials"
            title="Certifications & Continuous Learning"
            highlight="Continuous Learning"
            subtitle="Verified LinkedIn Learning and Microsoft Press credentials in Tableau, Power BI, Data Analytics, Python, Pandas, and MySQL."
          />

          <div
            role="tablist"
            aria-label="Filter certificates by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#F8FAFC] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-[#25354A] self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0B2545] dark:bg-[#14B8A6] text-white dark:text-[#0B1220] font-semibold'
                      : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#102A43] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((certificate, idx) => (
            <CertificateCard
              key={certificate.id}
              certificate={certificate}
              index={idx}
              onViewCertificate={onSelectCertificate}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
