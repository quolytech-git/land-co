import { createContext, useContext } from 'react';

/**
 * False while the loading screen covers the page. Entrance animations that
 * run on mount wait for it, so they aren't played where nobody can see them.
 */
export const IntroReadyContext = createContext(true);

export const useIntroReady = () => useContext(IntroReadyContext);
