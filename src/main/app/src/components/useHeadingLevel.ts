import React, { use } from 'react';

export const HeadingLevelContext = React.createContext(0);

// Palauttaa nykyisen otsikkotason ja sitä vastaavan HTML-elementin (h1–h6).
// Taso on 0, jos ollaan HeadingBoundaryn ulkopuolella.
export const useHeadingLevel = () => {
  const level = use(HeadingLevelContext);
  return {
    level,
    component: `h${Math.min(6, Math.max(1, level))}` as React.ElementType,
  };
};
