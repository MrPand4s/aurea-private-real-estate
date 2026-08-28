import React, { createContext, useContext, useState, useCallback } from "react";

const ModalContext = createContext(null);

export function ModalProvider({ children }) {
  // Schedule Visit Modal
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const [scheduleProperty, setScheduleProperty] = useState(null);

  // Lead / Interest Modal
  const [isLeadOpen, setIsLeadOpen] = useState(false);
  const [leadProperty, setLeadProperty] = useState(null);
  const [leadAction, setLeadAction] = useState("TENHO_INTERESSE");

  // Lifestyle Match Modal
  const [isLifestyleOpen, setIsLifestyleOpen] = useState(false);

  const openScheduleModal = useCallback((property = null) => {
    setScheduleProperty(property);
    setIsScheduleOpen(true);
  }, []);

  const closeScheduleModal = useCallback(() => {
    setIsScheduleOpen(false);
    setScheduleProperty(null);
  }, []);

  const openLeadModal = useCallback((property = null, action = "TENHO_INTERESSE") => {
    setLeadProperty(property);
    setLeadAction(action);
    setIsLeadOpen(true);
  }, []);

  const closeLeadModal = useCallback(() => {
    setIsLeadOpen(false);
    setLeadProperty(null);
  }, []);

  const openLifestyleModal = useCallback(() => {
    setIsLifestyleOpen(true);
  }, []);

  const closeLifestyleModal = useCallback(() => {
    setIsLifestyleOpen(false);
  }, []);

  return (
    <ModalContext.Provider
      value={{
        isScheduleOpen,
        scheduleProperty,
        openScheduleModal,
        closeScheduleModal,
        isLeadOpen,
        leadProperty,
        leadAction,
        openLeadModal,
        closeLeadModal,
        isLifestyleOpen,
        openLifestyleModal,
        closeLifestyleModal
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error("useModal must be used within ModalProvider");
  }
  return ctx;
}
