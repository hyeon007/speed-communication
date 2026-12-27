'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { ConsultForm } from '@/components/consult-form';

type ConsultModalProps = {
  isOpen: boolean;
  onCloseAction: () => void;
  defaultInterestDevice?: string;
  // Changes on every open so the form starts fresh with the device that was just clicked.
  openCount: number;
};

export function ConsultModal({
  isOpen,
  onCloseAction,
  defaultInterestDevice = '',
  openCount,
}: ConsultModalProps) {
  const modalRef = useRef<HTMLDivElement | null>(null);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        onCloseAction();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onCloseAction]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const opener = document.activeElement as HTMLElement | null;
    const timer = window.setTimeout(() => {
      modalRef.current?.querySelector<HTMLElement>('input[name="name"]')?.focus();
    }, 30);

    return () => {
      window.clearTimeout(timer);
      // Runs after the page is interactive again, so keyboard users return to where they were.
      window.setTimeout(() => opener?.focus(), 0);
    };
  }, [isOpen]);

  const getFocusableElements = () => {
    if (!modalRef.current) {
      return [];
    }

    return Array.from(
      modalRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((element) => element.offsetParent !== null);
  };

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleFocusTrap = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') {
        return;
      }

      const elements = getFocusableElements();
      if (!elements.length) {
        return;
      }

      const activeElement = document.activeElement as HTMLElement | null;
      const currentIndex = activeElement ? elements.indexOf(activeElement) : -1;
      const lastIndex = elements.length - 1;

      const nextIndex = event.shiftKey
        ? currentIndex <= 0
          ? lastIndex
          : currentIndex - 1
        : currentIndex === -1 || currentIndex >= lastIndex
          ? 0
          : currentIndex + 1;

      event.preventDefault();
      elements[nextIndex]?.focus();
    };

    window.addEventListener('keydown', handleFocusTrap, true);
    return () => window.removeEventListener('keydown', handleFocusTrap, true);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleFocusIn = (event: FocusEvent) => {
      if (!modalRef.current) {
        return;
      }

      const target = event.target as Node | null;
      if (target && !modalRef.current.contains(target)) {
        const elements = getFocusableElements();
        elements[0]?.focus();
      }
    };

    document.addEventListener('focusin', handleFocusIn, true);
    return () => document.removeEventListener('focusin', handleFocusIn, true);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !modalRef.current) {
      return;
    }

    const bodyChildren = Array.from(document.body.children) as HTMLElement[];
    const backdrop = bodyChildren.find(
      (element) =>
        element !== modalRef.current &&
        element.className.includes('fixed inset-0') &&
        element.className.includes('bg-black/50'),
    );

    const keepElements = new Set<HTMLElement>([modalRef.current]);
    if (backdrop) {
      keepElements.add(backdrop);
    }

    const hiddenElements: HTMLElement[] = [];

    for (const element of bodyChildren) {
      if (keepElements.has(element)) {
        continue;
      }

      element.setAttribute('data-consult-modal-hidden', 'true');
      element.setAttribute('aria-hidden', 'true');
      element.setAttribute('inert', '');
      hiddenElements.push(element);
    }

    return () => {
      for (const element of hiddenElements) {
        element.removeAttribute('aria-hidden');
        element.removeAttribute('inert');
        element.removeAttribute('data-consult-modal-hidden');
      }
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onCloseAction}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="consult-modal-title"
            ref={modalRef}
            className="fixed inset-x-4 top-1/2 z-50 mx-auto flex max-h-[90dvh] max-w-lg -translate-y-1/2 flex-col overflow-hidden rounded-2xl bg-[#faf9f7] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#e5e0d8] px-6 py-4">
              <h2 id="consult-modal-title" className="font-serif text-xl font-normal text-[#1a1a1a]">
                상담 신청 접수
              </h2>
              <button
                type="button"
                onClick={onCloseAction}
                className="rounded-full p-2 text-[#5a5a5a] transition-colors duration-300 hover:bg-[#e5e0d8] hover:text-[#1a1a1a]"
                aria-label="닫기"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <ConsultForm key={openCount} layout="modal" defaultInterestDevice={defaultInterestDevice} />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
