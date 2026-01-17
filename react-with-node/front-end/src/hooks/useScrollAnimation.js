import { useInView } from 'react-intersection-observer';

export const useScrollAnimation = (options = {}) => {
  return useInView({
    triggerOnce: true,
    threshold: 0.2,
    ...options,
  });
};
