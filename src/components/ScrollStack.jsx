import { useLayoutEffect, useRef, useCallback } from 'react';
import Lenis from 'lenis';

export const ScrollStackItem = ({ children, itemClassName = '' }) => (
  <div
    className={`scroll-stack-card relative w-full h-80 my-8 p-12 rounded-[40px] shadow-[0_0_30px_rgba(0,0,0,0.1)] box-border origin-top will-change-transform group ${itemClassName}`.trim()}
    style={{
      backfaceVisibility: 'hidden',
      transformStyle: 'preserve-3d',
      transform: 'translate3d(0, calc(var(--stack-y, 0px) + var(--hover-y, 0px)), 0) scale(calc(var(--stack-scale, 1) + var(--hover-scale, 0))) rotate(var(--stack-rotate, 0deg))',
      zIndex: 'var(--card-z, 1)',
      transition: 'filter 0.4s ease, transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease',
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.setProperty('--hover-y', '-12px');
      e.currentTarget.style.setProperty('--hover-scale', '0.015');
      e.currentTarget.style.setProperty('z-index', '999', 'important'); 
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.setProperty('--hover-y', '0px');
      e.currentTarget.style.setProperty('--hover-scale', '0px');
      e.currentTarget.style.zIndex = 'var(--card-z, 1)';
    }}
  >
    {children}
  </div>
);

const ScrollStack = ({
  children,
  className = '',
  itemDistance = 100,
  itemScale = 0.03,
  itemStackDistance = 30,
  stackPosition = '20%',
  scaleEndPosition = '10%',
  baseScale = 0.85,
  rotationAmount = 0,
  blurAmount = 0,
  useWindowScroll = false,
  onStackComplete
}) => {
  const scrollerRef = useRef(null);
  const stackCompletedRef = useRef(false);
  const animationFrameRef = useRef(null);
  const lenisRef = useRef(null);
  const cardsRef = useRef([]);
  const lastTransformsRef = useRef(new Map());
  const isUpdatingRef = useRef(false);
  const cachedOffsetsRef = useRef([]);

  const calculateProgress = useCallback((scrollTop, start, end) => {
    if (scrollTop < start) return 0;
    if (scrollTop > end) return 1;
    return (scrollTop - start) / (end - start);
  }, []);

  const parsePercentage = useCallback((value, containerHeight) => {
    if (typeof value === 'string' && value.includes('%')) {
      return (parseFloat(value) / 100) * containerHeight;
    }
    return parseFloat(value);
  }, []);

  const getScrollData = useCallback(() => {
    if (useWindowScroll) {
      return {
        scrollTop: window.scrollY,
        containerHeight: window.innerHeight,
      };
    } else {
      const scroller = scrollerRef.current;
      return {
        scrollTop: scroller ? scroller.scrollTop : 0,
        containerHeight: scroller ? scroller.clientHeight : 0,
      };
    }
  }, [useWindowScroll]);

  const getElementOffset = useCallback((element) => {
    if (useWindowScroll) {
      const rect = element.getBoundingClientRect();
      return rect.top + window.scrollY;
    } else {
      return element.offsetTop;
    }
  }, [useWindowScroll]);

  const updateCardTransforms = useCallback(() => {
    if (!cardsRef.current.length || isUpdatingRef.current) return;
    isUpdatingRef.current = true;

    const { scrollTop, containerHeight } = getScrollData();
    const stackPositionPx = parsePercentage(stackPosition, containerHeight);
    const scaleEndPositionPx = parsePercentage(scaleEndPosition, containerHeight);

    const endElement = useWindowScroll
      ? document.querySelector('.scroll-stack-end')
      : scrollerRef.current?.querySelector('.scroll-stack-end');
    const endElementTop = endElement ? getElementOffset(endElement) : 0;

    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      
      const cardTop = cachedOffsetsRef.current[i] || getElementOffset(card);
      
      const triggerStart = cardTop - stackPositionPx - itemStackDistance * i;
      const triggerEnd = cardTop - scaleEndPositionPx;
      const pinStart = cardTop - stackPositionPx - itemStackDistance * i;
      const pinEnd = endElementTop - containerHeight / 2;

      const scaleProgress = calculateProgress(scrollTop, triggerStart, triggerEnd);
      const targetScale = baseScale + i * itemScale;
      const scale = 1 - scaleProgress * (1 - targetScale);
      const rotation = rotationAmount ? i * rotationAmount * scaleProgress : 0;

      let blur = 0;
      if (blurAmount) {
        let topCardIndex = -1;
        for (let j = 0; j < cardsRef.current.length; j++) {
          const jCardTop = cachedOffsetsRef.current[j] || getElementOffset(cardsRef.current[j]);
          const jTriggerStart = jCardTop - stackPositionPx - itemStackDistance * j;
          if (scrollTop >= jTriggerStart) {
            topCardIndex = j;
          }
        }
        if (topCardIndex >= 0 && i < topCardIndex) {
          const depthInStack = topCardIndex - i;
          blur = Math.min(depthInStack * blurAmount, 8);
        }
      }

      let translateY = 0;
      const isPinned = scrollTop >= pinStart && scrollTop <= pinEnd;
      if (isPinned) {
        translateY = scrollTop - cardTop + stackPositionPx + itemStackDistance * i;
      } else if (scrollTop > pinEnd) {
        translateY = pinEnd - cardTop + stackPositionPx + itemStackDistance * i;
      }

      const newTransform = {
        translateY: Math.round(translateY * 100) / 100,
        scale: Math.round(scale * 1000) / 1000,
        rotation: Math.round(rotation * 100) / 100,
        blur: Math.round(blur * 100) / 100
      };

      const lastTransform = lastTransformsRef.current.get(i);
      const hasChanged =
        !lastTransform ||
        Math.abs(lastTransform.translateY - newTransform.translateY) > 0.1 ||
        Math.abs(lastTransform.scale - newTransform.scale) > 0.001 ||
        Math.abs(lastTransform.rotation - newTransform.rotation) > 0.1 ||
        Math.abs(lastTransform.blur - newTransform.blur) > 0.1;

      if (hasChanged) {
        card.style.setProperty('--stack-y', `${newTransform.translateY}px`);
        card.style.setProperty('--stack-scale', `${newTransform.scale}`);
        card.style.setProperty('--stack-rotate', `${newTransform.rotation}deg`);
        
        const calculatedZIndex = isPinned || scrollTop > pinEnd ? 100 + i : 10 - i;
        card.style.setProperty('--card-z', calculatedZIndex.toString());
        if (!card.matches(':hover')) {
          card.style.zIndex = calculatedZIndex.toString();
        }

        card.style.filter = newTransform.blur > 0 ? `blur(${newTransform.blur}px)` : 'none';
        lastTransformsRef.current.set(i, newTransform);
      }

      // Check if the final card has finished pinning and stack transitions are complete
      if (i === cardsRef.current.length - 1) {
        const hasPassedPinEnd = scrollTop >= pinEnd - 10; 
        if (hasPassedPinEnd && !stackCompletedRef.current) {
          stackCompletedRef.current = true;
          // Safely execute layout transit step passing along instantiated controller hook references
          if (onStackComplete) {
            onStackComplete(lenisRef.current);
          }
        } else if (!hasPassedPinEnd && stackCompletedRef.current) {
          stackCompletedRef.current = false;
        }
      }
    });
    isUpdatingRef.current = false;
  }, [
    itemScale,
    itemStackDistance,
    stackPosition,
    scaleEndPosition,
    baseScale,
    rotationAmount,
    blurAmount,
    useWindowScroll,
    onStackComplete,
    calculateProgress,
    parsePercentage,
    getScrollData,
    getElementOffset
  ]);

  const handleScroll = useCallback(() => {
    updateCardTransforms();
  }, [updateCardTransforms]);

  const setupLenis = useCallback(() => {
    const config = {
      duration: 1.2,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
      infinite: false,
      lerp: 0.1,
    };

    let lenis;
    if (useWindowScroll) {
      lenis = new Lenis(config);
    } else {
      const scroller = scrollerRef.current;
      if (!scroller) return null;
      lenis = new Lenis({
        ...config,
        wrapper: scroller,
        content: scroller.querySelector('.scroll-stack-inner')
      });
    }

    lenis.on('scroll', handleScroll);

    const raf = time => {
      lenis.raf(time);
      animationFrameRef.current = requestAnimationFrame(raf);
    };
    animationFrameRef.current = requestAnimationFrame(raf);

    lenisRef.current = lenis;
    return lenis;
  }, [handleScroll, useWindowScroll]);

  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    
    let endMarker = useWindowScroll 
      ? document.querySelector('.scroll-stack-end')
      : scroller?.querySelector('.scroll-stack-end');
      
    if (!endMarker && (useWindowScroll || scroller)) {
      endMarker = document.createElement('div');
      endMarker.className = 'scroll-stack-end';
      if (useWindowScroll) {
        document.body.appendChild(endMarker);
      } else {
        scroller.appendChild(endMarker);
      }
    }

    const cards = Array.from(
      useWindowScroll
        ? document.querySelectorAll('.scroll-stack-card')
        : scroller?.querySelectorAll('.scroll-stack-card') || []
    );

    cardsRef.current = cards;
    cachedOffsetsRef.current = cards.map(card => getElementOffset(card));

    cards.forEach((card, i) => {
      if (i < cards.length - 1) {
        card.style.marginBottom = `${itemDistance}px`;
      }
      card.style.willChange = 'transform, filter';
      card.style.setProperty('--card-z', (10 - i).toString());
      card.style.zIndex = (10 - i).toString();
    });

    const lenisInstance = setupLenis();
    
    if (endMarker) {
      endMarker.style.marginTop = `${itemDistance * 2}px`;
    }

    setTimeout(() => {
      if (cardsRef.current.length) {
        cachedOffsetsRef.current = cardsRef.current.map(card => getElementOffset(card));
        updateCardTransforms();
      }
    }, 100);

    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      if (lenisRef.current) {
        lenisRef.current.off('scroll', handleScroll);
        lenisRef.current.destroy();
      }
      if (endMarker && useWindowScroll && document.body.contains(endMarker)) {
        document.body.removeChild(endMarker);
      }
    };
  }, [setupLenis, itemDistance, useWindowScroll, handleScroll, updateCardTransforms, getElementOffset]);

  if (useWindowScroll) {
    return <div className={`scroll-stack-window ${className}`}>{children}</div>;
  }

  return (
    <div ref={scrollerRef} className={`scroll-stack-container overflow-y-auto h-screen relative ${className}`}>
      <div className="scroll-stack-inner relative min-h-full">
        {children}
        <div className="scroll-stack-end h-1 w-full absolute bottom-0" />
      </div>
    </div>
  );
};

export default ScrollStack;
