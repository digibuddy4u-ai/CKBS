import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Container from '../ui/Container';
import { useServiceNavigation } from '../../hooks/useServiceNavigation';
import TextReveal from '../animations/TextReveal';
import ScrollReveal from '../animations/ScrollReveal';
import PracticePreviewArt from './PracticePreviewArt';
import { practiceAreas } from '../../data/services';
import { scrollToSection } from '../../utils/helpers';

export default function Services() {
  const [activeId, setActiveId] = useState(practiceAreas[0].id);
  const [openMobileId, setOpenMobileId] = useState(practiceAreas[0].id);
  const tabRefs = useRef([]);
  const serviceNav = useServiceNavigation();

  const activeArea =
    practiceAreas.find((area) => area.id === activeId) || practiceAreas[0];

  const handleLinkNavigation = (event, href, fallbackSlug) => {
    if (href && href.startsWith('/services/') && serviceNav?.navigateWithCurtain) {
      event.preventDefault();
      const targetSlug = href.replace('/services/', '').split('#')[0] || fallbackSlug;
      serviceNav.navigateWithCurtain(targetSlug, href);
      return;
    }
    if (href && href.startsWith('#')) {
      event.preventDefault();
      scrollToSection(href);
    }
  };

  const handleStepSelect = (area) => {
    setActiveId(area.id);
  };

  const handleTabKeyDown = (event, index) => {
    const total = practiceAreas.length;
    let nextIndex = null;

    if (event.key === 'ArrowDown') {
      nextIndex = (index + 1) % total;
    } else if (event.key === 'ArrowUp') {
      nextIndex = (index - 1 + total) % total;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = total - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextArea = practiceAreas[nextIndex];
      setActiveId(nextArea.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="ckbs-practices-section py-18 sm:py-22 lg:py-28"
    >
      <Container>
        {/* Top split heading */}
        <div className="ckbs-practices-top">
          <h2
            id="services-heading"
            className="text-[1.95rem] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#061535] sm:text-[2.45rem] lg:text-[2.75rem] xl:text-[2.95rem]"
          >
            <TextReveal delay={0.04}>
              <span className="block">Everything your business</span>
              <span className="block">has to keep, file or prove.</span>
            </TextReveal>
          </h2>

          <ScrollReveal delay={0.14} y={18}>
            <p className="max-w-[40ch] text-[15px] leading-[1.68] text-[#061535]/72 sm:text-[15.5px]">
              Pick a practice area. Senior specialists oversee every engagement,
              and we clarify what regulations require before we quote.
            </p>
          </ScrollReveal>
        </div>

        {/* Desktop Interactive Split (>=1024px) */}
        <div className="ckbs-practices-desktop">
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label="CKBS practice areas"
            className="ckbs-practices-list"
          >
            {practiceAreas.map((area, index) => {
              const isActive = area.id === activeArea.id;
              return (
                <button
                  key={area.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`practice-tab-${area.id}`}
                  aria-selected={isActive}
                  aria-controls="ckbs-practice-tabpanel"
                  tabIndex={isActive ? 0 : -1}
                  data-active={isActive}
                  onMouseEnter={() => setActiveId(area.id)}
                  onFocus={() => setActiveId(area.id)}
                  onClick={() => handleStepSelect(area)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className="ckbs-practices-row"
                >
                  <span className="ckbs-practices-no">{area.stepNo}</span>
                  <span className="ckbs-practices-name">{area.title}</span>
                  <span className="ckbs-practices-cadence">{area.cadence}</span>
                  <span className="ckbs-practices-arrow" aria-hidden="true">
                    <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2.1} />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Sticky Interactive Preview Card */}
          <div
            id="ckbs-practice-tabpanel"
            role="tabpanel"
            aria-labelledby={`practice-tab-${activeArea.id}`}
            className="ckbs-practices-detail"
          >
            <motion.div
              key={activeArea.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full flex-col"
            >
              <div className="ckbs-practices-stage">
                <PracticePreviewArt area={activeArea} />
              </div>

              <div className="ckbs-practices-body flex-1">
                <p className="ckbs-practices-desc">{activeArea.description}</p>

                <ul className="ckbs-practices-sublinks">
                  {activeArea.subLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        onClick={(e) => handleLinkNavigation(e, link.href, activeArea.slug)}
                        className="ckbs-practices-sublink"
                      >
                        <span>{link.label}</span>
                        <ArrowRight className="h-[15px] w-[15px]" strokeWidth={1.9} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Mobile & Tablet Accordion (<1024px) */}
        <ol className="ckbs-practices-acc" aria-label="CKBS practice areas">
          {practiceAreas.map((area) => {
            const isOpen = openMobileId === area.id;
            return (
              <li
                key={area.id}
                className="ckbs-acc-item"
                data-open={isOpen}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`ckbs-acc-panel-${area.id}`}
                  onClick={() =>
                    setOpenMobileId((prev) => (prev === area.id ? null : area.id))
                  }
                  className="ckbs-acc-trigger"
                >
                  <span className="ckbs-practices-no">{area.stepNo}</span>
                  <span className="ckbs-practices-name">{area.title}</span>
                  <span className="ckbs-practices-cadence">{area.cadence}</span>
                  <span className="ckbs-acc-plus" aria-hidden="true" />
                </button>

                <div
                  id={`ckbs-acc-panel-${area.id}`}
                  className="ckbs-acc-panel"
                  aria-hidden={!isOpen}
                >
                  <div className="ckbs-acc-inner">
                    <div className="ckbs-acc-card">
                      <div className="ckbs-practices-stage ckbs-acc-stage">
                        {isOpen && (
                          <PracticePreviewArt
                            key={`mob-${area.id}`}
                            area={area}
                          />
                        )}
                      </div>

                      <div className="ckbs-practices-body">
                        <p className="ckbs-practices-desc">{area.description}</p>

                        <ul className="ckbs-practices-sublinks">
                          {area.subLinks.map((link) => (
                            <li key={link.label}>
                              <a
                                href={link.href}
                                tabIndex={isOpen ? 0 : -1}
                                onClick={(e) => handleLinkNavigation(e, link.href, area.slug)}
                                className="ckbs-practices-sublink"
                              >
                                <span>{link.label}</span>
                                <ArrowRight
                                  className="h-[15px] w-[15px]"
                                  strokeWidth={1.9}
                                />
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
