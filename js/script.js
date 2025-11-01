// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Check if desktop
const isMobile = window.innerWidth < 768;

if (!isMobile) {
  
  // ===== CARD 1 - Slides from left with rotation =====
  gsap.fromTo("#card1", 
    {
      x: -410,
      y: -380,
      rotation: -16,
      opacity: 1
    },
    {
      x: 0,
      y: 0,
      rotation: 0,
      opacity: 1,
      ease: "none",
      scrollTrigger: {
        trigger: "#cardsWrapper",
        start: "top bottom",
        end: "center center",
        scrub: .2
      }
    }
  );

  // ===== CARD 2 - Slides from top =====
  gsap.fromTo("#card2",
    {
      y: 50,
      opacity: 1
    },
    {
      y: 0,
      opacity: 1,
      ease: "none",
      scrollTrigger: {
        trigger: "#cardsWrapper",
        start: "top bottom",
        end: "center center",
        scrub: true,
      }
    }
  );

  // ===== CARD 3 - Slides from bottom  =====
  gsap.fromTo("#card3",
    {
      y: -300,
      scale: 1,
      opacity: 1
    },
    {
      y: 0,
      scale: 1,
      opacity: 1,
      ease: "none",
      scrollTrigger: {
        trigger: "#cardsWrapper",
        start: "top bottom",
        end: "center center",
        scrub: true,
      }
    }
  );

  // ===== CARD 4 - Slides from right with rotation =====
  gsap.fromTo("#card4",
    {
      x: 250,
      y: -20,
      rotation: 18,
      opacity: 1
    },
    {
      x: 0,
      y: 0,
      rotation: 0,
      opacity: 1,
      ease: "none",
      scrollTrigger: {
        trigger: "#cardsWrapper",
        start: "top bottom",
        end: "center center",
        scrub: true,
      }
    }
  );

  // ===== CARD 5 - Slides from right-bottom with fade =====
  gsap.fromTo("#card5",
    {
      x: 250,
      y: 150,
      rotation: 15,
      opacity: 1
    },
    {
      x: 0,
      y: 0,
      rotation: 0,
      opacity: 1,
      ease: "none",
      scrollTrigger: {
        trigger: "#cardsWrapper",
        start: "top bottom",
        end: "center center",
        scrub: true,
      }
    }
  );

  // Refresh ScrollTrigger on window resize
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) {
      ScrollTrigger.refresh();
    }
  });
}


// ===== new 

document.addEventListener('DOMContentLoaded', () => {
    const cards = Array.from(document.querySelectorAll('.card'));
    const total = cards.length;

    // --- Configuration ---
    const width = 500;
    const height = 400;
    const cardDistance = 60;
    const verticalDistance = 70;
    const delay = 3000; // 3 seconds
    const skewAmount = 6;
    
    // Animation easing and duration config
    const config = {
        ease: 'elastic.out(0.6, 0.9)',
        durDrop: 2,
        durMove: 2,
        durReturn: 2,
        promoteOverlap: 0.9,
        returnDelay: 0.05
    };
    
    let order = Array.from({ length: total }, (_, i) => i);
    let isAnimating = false;


    const makeSlot = (i) => ({
        x: i * cardDistance,
        y: -i * verticalDistance,
        z: -i * cardDistance * 1.5,
        zIndex: total - i
    });


    const placeNow = (el, slot, skew) => {
        gsap.set(el, {
            x: slot.x,
            y: slot.y,
            z: slot.z,
            width: width,
            height: height,
            xPercent: -50,
            yPercent: -50,
            skewY: skew,
            transformOrigin: 'center center',
            zIndex: slot.zIndex,
            backfaceVisibility: 'hidden',
            willChange: 'transform'
        });
    };

 
    cards.forEach((card, i) => {
        placeNow(card, makeSlot(i), skewAmount);
    });

    // The main animation function
    const swap = () => {
        if (isAnimating || order.length < 2) return;
        isAnimating = true;

        const [front, ...rest] = order;
        const elFront = cards[front];
        
        const tl = gsap.timeline({
            onComplete: () => {
                isAnimating = false;
            }
        });

        // 1. Drop the front card down
        tl.to(elFront, {
            y: '+=500',
            duration: config.durDrop,
            ease: config.ease
        });

        // 2. Promote the other cards forward
        tl.addLabel('promote', `-=${config.durDrop * config.promoteOverlap}`);
        rest.forEach((idx, i) => {
            const el = cards[idx];
            const slot = makeSlot(i);
            tl.set(el, { zIndex: slot.zIndex }, 'promote');
            tl.to(el, {
                x: slot.x,
                y: slot.y,
                z: slot.z,
                duration: config.durMove,
                ease: config.ease
            }, `promote+=${i * 0.15}`);
        });

        // 3. Return the dropped card to the back of the stack
        const backSlot = makeSlot(total - 1);
        tl.addLabel('return', `promote+=${config.durMove * config.returnDelay}`);
        tl.call(() => {
            gsap.set(elFront, { zIndex: backSlot.zIndex });
        }, null, 'return');

        tl.to(elFront, {
            x: backSlot.x,
            y: backSlot.y,
            z: backSlot.z,
            duration: config.durReturn,
            ease: config.ease
        }, 'return');

        // Update the card order
        tl.call(() => {
            order = [...rest, front];
        });
    };

  
    swap(); 
    setInterval(swap, delay);
});
