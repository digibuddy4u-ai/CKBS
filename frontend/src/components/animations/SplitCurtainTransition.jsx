import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { siteConfig } from '../../config/siteConfig';
import { serviceDetailsBySlug } from '../../data/serviceDetails';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ServiceNavigationContext } from '../../hooks/useServiceNavigation';
import { gsap } from '../../utils/animationUtils';

/**
 * Global split-screen curved-curtain transition provider inspired by ebs.ae.
 * Smoothly opens the split navy/mist overlay on service step click, navigates to
 * /services/:slug underneath, and closes upward with a curved cyan-rimmed wipe.
 */
export function ServiceTransitionProvider({ children }) {
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();

  const [transitionState, setTransitionState] = useState(null);
  const overlayRef = useRef(null);
  const timersRef = useRef([]);
  const navigateRef = useRef(navigate);
  const isTransitioningRef = useRef(false);

  useEffect(() => {
    navigateRef.current = navigate;
  }, [navigate]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const navigateWithCurtain = useCallback(
    (slug, targetPath = `/services/${slug}`) => {
      if (isTransitioningRef.current) return;

      const detail = serviceDetailsBySlug[slug];
      if (!detail || reducedMotion) {
        navigateRef.current(targetPath);
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }

      isTransitioningRef.current = true;
      clearTimers();
      document.body.style.overflow = 'hidden';
      setTransitionState({
        key: Date.now(),
        title: detail.title,
        subtitle: detail.transitionSubtitle,
        dotSymbol: detail.dotSymbol,
        targetPath,
      });
    },
    [reducedMotion]
  );

  useEffect(() => {
    if (!transitionState) return undefined;
    const overlay = overlayRef.current;
    if (!overlay) return undefined;

    let hasNavigated = false;
    isTransitioningRef.current = true;

    const ctx = gsap.context(() => {
      // Smooth arrival from bottom/fade
      gsap.fromTo(
        overlay,
        { yPercent: 100, opacity: 0.96 },
        { yPercent: 0, opacity: 1, duration: 0.56, ease: 'power3.out' }
      );
    }, overlayRef);

    // Navigate underneath once split curtain covers viewport & progress bar fills
    const navTimer = setTimeout(() => {
      if (hasNavigated) return;
      hasNavigated = true;
      navigateRef.current(transitionState.targetPath);
      if (!transitionState.targetPath.includes('#')) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    }, 820);

    // Curved upward exit wipe revealing destination page
    const exitTimer = setTimeout(() => {
      gsap.to(overlay, {
        yPercent: -108,
        borderBottomLeftRadius: '50% 18%',
        borderBottomRightRadius: '50% 18%',
        duration: 0.68,
        ease: 'power3.inOut',
        onComplete: () => {
          isTransitioningRef.current = false;
          document.body.style.overflow = '';
          setTransitionState(null);
        },
      });
    }, 1120);

    timersRef.current.push(navTimer, exitTimer);

    return () => {
      clearTimers();
      isTransitioningRef.current = false;
      document.body.style.overflow = '';
      ctx.revert();
    };
  }, [transitionState]);

  return (
    <ServiceNavigationContext.Provider value={{ navigateWithCurtain }}>
      {children}

      {transitionState && (
        <div
          ref={overlayRef}
          key={transitionState.key}
          role="presentation"
          aria-hidden="true"
          className="ckbs-split-transition"
        >
          <div className="ckbs-split-grid">
            {/* Left / Top Dark Navy Half */}
            <div className="ckbs-split-left">
              <div>
                <img
                  src={siteConfig.branding.logoLightSrc}
                  alt={siteConfig.branding.logoAlt}
                  className="h-12 sm:h-14 w-auto object-contain"
                />
              </div>

              <div className="my-auto py-6">
                <h2 className="text-[2.2rem] sm:text-[3.2rem] lg:text-[4rem] font-extrabold tracking-[-0.03em] leading-none text-white">
                  {transitionState.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base font-medium text-[#6be2ff]/85">
                  {transitionState.subtitle}
                </p>
              </div>

              <div>
                <div className="ckbs-split-progress-track">
                  <div className="ckbs-split-progress-fill" />
                </div>
              </div>
            </div>

            {/* Curved Desktop Vertical Cyan Divider */}
            <svg
              viewBox="0 0 120 900"
              preserveAspectRatio="none"
              className="ckbs-split-curve-desktop"
              aria-hidden="true"
            >
              <path
                d="M0,0 L48,0 Q114,450 48,900 L0,900 Z"
                fill="#061535"
              />
              <path
                d="M48,0 Q114,450 48,900"
                fill="none"
                stroke="#18bdeb"
                strokeWidth="3"
              />
            </svg>

            {/* Curved Mobile Horizontal Cyan Divider */}
            <svg
              viewBox="0 0 400 70"
              preserveAspectRatio="none"
              className="ckbs-split-curve-mobile"
              aria-hidden="true"
            >
              <path
                d="M0,0 L400,0 L400,26 Q200,68 0,26 Z"
                fill="#061535"
              />
              <path
                d="M0,26 Q200,68 400,26"
                fill="none"
                stroke="#18bdeb"
                strokeWidth="2.5"
              />
            </svg>

            {/* Right / Bottom Soft Mist Half with Dotted Matrix Symbol */}
            <div className="ckbs-split-right">
              <span className="ckbs-split-dots">{transitionState.dotSymbol}</span>
            </div>
          </div>
        </div>
      )}
    </ServiceNavigationContext.Provider>
  );
}
