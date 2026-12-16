import { cn } from '../../utils/helpers';

/**
 * Centered responsive layout container matching the 1440px corporate rail.
 */
export default function Container({ as: Component = 'div', className = '', children, ...props }) {
  return (
    <Component
      className={cn(
        'mx-auto w-full max-w-[1440px] px-[18px] sm:px-7 lg:px-12 xl:px-[72px]',
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
