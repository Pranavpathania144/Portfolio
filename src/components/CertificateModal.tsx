import { useEffect, useState } from 'react';
import { Check, Copy, Download, Loader2, X } from 'lucide-react';
import { Certificate } from '../data/certificates';
import { downloadCertificateAsPdf } from '../utils/downloadCertificatePdf';

interface CertificateModalProps {
  certificate: Certificate | null;
  onClose: () => void;
}

export default function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  const [copiedId, setCopiedId] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  useEffect(() => {
    if (!certificate) return;
    setCopiedId(false);
    setDownloadError(null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [certificate, onClose]);

  if (!certificate) return null;

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(certificate.credentialId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    } catch {
      setCopiedId(false);
    }
  };

  const handleDownloadPdf = async () => {
    if (downloading) return;
    setDownloading(true);
    setDownloadError(null);
    try {
      await downloadCertificateAsPdf(certificate);
    } catch {
      setDownloadError('Unable to generate PDF for this certificate.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-heading"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#131D2E] border border-[#E2E8F0] dark:border-[#25354A] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 dark:bg-[#131D2E]/95 backdrop-blur-xs border-b border-[#E2E8F0] dark:border-[#25354A]">
          <span className="text-xs font-semibold text-[#0EA5A4] dark:text-[#5EEAD4]">
            {certificate.category} · {certificate.date}
            {certificate.duration ? ` · ${certificate.duration}` : ''}
          </span>
          <button
            type="button"
            aria-label="Close certificate preview"
            onClick={onClose}
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-[#25354A] text-[#102A43] dark:text-[#F8FAFC] hover:border-[#0EA5A4] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Full-Resolution Uploaded Certificate Image */}
          <div className="rounded-xl overflow-hidden border border-[#E2E8F0] dark:border-[#25354A] bg-[#F8FAFC] dark:bg-[#0B1220]">
            <img
              src={certificate.image}
              alt={`${certificate.title} full certificate`}
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[62vh] object-contain mx-auto"
            />
          </div>

          {/* Details & Credential ID */}
          <div className="space-y-3">
            <h2
              id="certificate-modal-heading"
              className="font-display text-xl sm:text-2xl font-bold text-[#0B2545] dark:text-[#F8FAFC]"
            >
              {certificate.title}
            </h2>
            <p className="text-sm font-medium text-[#0EA5A4] dark:text-[#5EEAD4]">
              Issued by {certificate.issuer}
            </p>
            <p className="text-sm text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
              {certificate.summary}
            </p>
            <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">
              Skills Covered:{' '}
              <span className="font-medium text-[#102A43] dark:text-[#F8FAFC]">
                {certificate.skills.join(' · ')}
              </span>
            </div>
          </div>

          {downloadError && (
            <p className="text-xs font-medium text-red-600 dark:text-red-400">
              {downloadError}
            </p>
          )}

          <div className="pt-4 border-t border-[#E2E8F0] dark:border-[#25354A] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs text-[#64748B] dark:text-[#94A3B8] break-all">
              Certificate ID:{' '}
              <span className="font-mono text-[#102A43] dark:text-[#CBD5E1]">
                {certificate.credentialId}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleCopyId}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#E2E8F0] dark:border-[#25354A] text-[#102A43] dark:text-[#F8FAFC] hover:border-[#0EA5A4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedId ? (
                  <Check className="w-3.5 h-3.5 text-[#0EA5A4]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedId ? 'Copied ID' : 'Copy Certificate ID'}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={downloading}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0B2545] hover:bg-[#13315C] dark:bg-[#14B8A6] dark:hover:bg-[#5EEAD4] text-white dark:text-[#0B1220] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
              >
                {downloading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                ) : (
                  <Download className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>{downloading ? 'Generating PDF...' : 'Download Certificate as PDF'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
