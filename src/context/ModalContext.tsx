import { createContext, useCallback, useContext, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import type { ModalKey } from '@/types';

interface ModalContextValue {
  activeModal: ModalKey | null;
  openModal: (key: ModalKey) => void;
  closeModal: () => void;
}

const ModalContext = createContext<ModalContextValue | null>(null);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [activeModal, setActiveModal] = useState<ModalKey | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const openModal = useCallback((key: ModalKey) => {
    setActiveModal((current) => {
      if (!current && document.activeElement instanceof HTMLElement) {
        lastFocusedRef.current = document.activeElement;
      }
      return key;
    });
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(null);
    window.requestAnimationFrame(() => {
      lastFocusedRef.current?.focus();
    });
  }, []);

  return (
    <ModalContext.Provider value={{ activeModal, openModal, closeModal }}>
      {children}
    </ModalContext.Provider>
  );
}

export function useModal(): ModalContextValue {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return context;
}
