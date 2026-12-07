import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Award, Download, Loader2, Maximize2 } from 'lucide-react';
import { Certificate } from '../data/certificates';
import { downloadCertificateAsPdf } from '../utils/downloadCertificatePdf';

interface CertificateCardProps {
  certificate: Certificate;
  index: number;
  onViewCertificate: (certificate: Certificate) => void;
}

export default function CertificateCard({
  certificate,
  index,
  onViewCertificate,
}: CertificateCardProps) {
  const prefersReduced = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const handleDownloadPdf = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      await downloadCertificateAsPdf(certificate);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="group bg-[#F8FAFC] dark:bg-[#1B293B] border border-[#E2E8F0] dark:border-[#25354A] hover:border-[#0EA5A4] dark:hover:border-[#14B8A6] rounded-2xl overflow-hidden flex flex-col justify-between transition-colors duration-150"
    >
      {/* Real Uploaded Certificate Image Preview */}
      <button
        type="button"
        onClick={() => onViewCertificate(certificate)}
        aria-label={`View full certificate for ${certificate.title}`}
        className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E2E8F0] dark:border-[#25354A] bg-white dark:bg-[#0B1220] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5A4]"
      >
        {!imgFailed ? (
          <img
            src={certificate.image}
            alt={`${certificate.title} — ${certificate.issuer}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
            <Award className="w-8 h-8 text-[#0EA5A4] mb-2" />
            <span className="text-xs font-semibold text-[#102A43] dark:text-[#F8FAFC]">
              {certificate.title}
            </span>
          </div>
        )}
      </button>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
            <span className="font-semibold text-[#0EA5A4] dark:text-[#5EEAD4]">
              {certificate.category}
            </span>
            <span className="tabular-nums">{certificate.date}</span>
          </div>

          <h3 className="font-display text-base font-bold text-[#0B2545] dark:text-[#F8FAFC] leading-snug">
            {certificate.title}
          </h3>

          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
            {certificate.issuer}
            {certificate.duration ? ` · ${certificate.duration}` : ''}
          </p>

          <div className="text-xs text-[#64748B] dark:text-[#94A3B8] pt-1">
            Skills:{' '}
            <span className="text-[#102A43] dark:text-[#CBD5E1]">
              {certificate.skills.join(' · ')}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onViewCertificate(certificate)}
            className="flex-1 min-h-[38px] inline-flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-semibold rounded-lg bg-[#0B2545] hover:bg-[#13315C] dark:bg-[#14B8A6] dark:hover:bg-[#5EEAD4] text-white dark:text-[#0B1220] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5 shrink-0" />
            <span>View Certificate</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={downloading}
            aria-label={`Download ${certificate.title} as PDF`}
            className="min-h-[38px] inline-flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-semibold rounded-lg bg-white dark:bg-[#131D2E] border border-[#E2E8F0] dark:border-[#25354A] text-[#102A43] dark:text-[#F8FAFC] hover:border-[#0EA5A4] dark:hover:border-[#5EEAD4] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
          >
            {downloading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
            ) : (
              <Download className="w-3.5 h-3.5 shrink-0" />
            )}
            <span>{downloading ? 'Saving...' : 'PDF'}</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
