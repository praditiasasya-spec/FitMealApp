import { useWindowDimensions } from 'react-native';
import { layout } from '../theme';

// Satu sumber kebenaran untuk breakpoint: HP < 768, Tablet >= 768, Desktop/Web >= 1024
export default function useResponsive() {
  const { width, height } = useWindowDimensions();
  const isTablet = width >= 768;
  const isDesktop = width >= 1024;
  const columns = isDesktop ? 4 : isTablet ? 3 : 2;
  const available = width - (isDesktop ? layout.sidebar : 0);
  const contentWidth = Math.min(available, layout.maxWidth) - layout.gutter * 2;

  const cardWidth = (cols = columns, gap = 12, w = contentWidth) => Math.floor((w - gap * (cols - 1)) / cols);

  return { width, height, isTablet, isDesktop, columns, contentWidth, cardWidth, maxWidth: layout.maxWidth };
}
