import { createContext, useContext } from 'react';

export const ServiceNavigationContext = createContext(null);

export function useServiceNavigation() {
  return useContext(ServiceNavigationContext);
}
