document.addEventListener('DOMContentLoaded', () => {

  gsap.registerPlugin(ScrollTrigger);

  // --- 1. SPLASH SCREEN & MUSIC ---
  const splashScreen = document.getElementById('splashScreen');
  const mainContent = document.getElementById('mainContent');
  const enterBtn = document.getElementById('enterBtn');
  const bgMusic = document.getElementById('bgMusic');
  const musicToggle = document.getElementById('musicToggle');
  const devPopup = document.getElementById('devPopup');
  const devPopupClose = document.getElementById('devPopupClose');

  // Developer popup (show once per browser)
  try {
    const dismissed = localStorage.getItem('devPopupDismissed') === '1';
    if (dismissed && devPopup) devPopup.style.display = 'none';
  } catch (_) {}

  if (devPopupClose && devPopup) {
    devPopupClose.addEventListener('click', (e) => {
      e.stopPropagation();
      devPopup.style.display = 'none';
      try { localStorage.setItem('devPopupDismissed', '1'); } catch (_) {}
    });
  }

  enterBtn.addEventListener('click', () => {
    // Fade out splash screen dramatically
    gsap.to(splashScreen, {
      opacity: 0,
      scale: 1.08,
      filter: 'blur(10px)',
      duration: 1.5,
      ease: 'power2.inOut',
      onComplete: () => {
        splashScreen.classList.add('hidden');
        mainContent.classList.remove('hidden');
        
        // Start playing music (muted or low volume handled by browser policies, usually requires interaction like this)
        bgMusic.play().then(() => {
          musicToggle.classList.add('playing');
        }).catch(err => console.log('Autoplay blocked', err));
        
        // ScrollTriggers needs to refresh after revealing main
        ScrollTrigger.refresh();
      }
    });
  });

  // Music toggle button logic
  musicToggle.addEventListener('click', () => {
    if (bgMusic.paused) {
      bgMusic.play();
      musicToggle.classList.add('playing');
    } else {
      bgMusic.pause();
      musicToggle.classList.remove('playing');
    }
  });


  // --- 2. AMBIENT EFFECTS (PETALS & FIREFLIES) ---
  function createAmbientEffects(containerId, count) {
    const container = document.getElementById(containerId);
    if(!container) return;
    
    // Create Falling Petals
    for (let i = 0; i < count; i++) {
      const petal = document.createElement('div');
      petal.classList.add('petal');
      
      const startX = Math.random() * 100; // vw
      const sizeScale = 0.5 + Math.random() * 0.9;
      const duration = 6 + Math.random() * 6; // 6s to 12s for majestic feel
      const delay = Math.random() * 6; 
      
      petal.style.left = `${startX}vw`;
      petal.style.transform = `scale(${sizeScale})`;
      petal.style.animation = `petalFall ${duration}s ease-in-out ${delay}s infinite`;
      
      if (container.classList.contains('slow-petals')) {
        petal.style.background = 'var(--blush)';
        petal.style.animationDuration = `${duration * 1.5}s`;
      }
      
      container.appendChild(petal);
    }

    // Create Floating Fireflies/Sparkles
    const sparkCount = count * 1.5;
    for (let j = 0; j < sparkCount; j++) {
      const sparkle = document.createElement('div');
      sparkle.classList.add('firefly');
      
      const startX = Math.random() * 100;
      const startY = Math.random() * 100;
      const duration = 3 + Math.random() * 4;
      const delay = Math.random() * 5;
      
      sparkle.style.left = `${startX}vw`;
      sparkle.style.top = `${startY}vh`;
      sparkle.style.animation = `fireflyFloat ${duration}s ease-in-out ${delay}s infinite alternate`;
      
      container.appendChild(sparkle);
    }
  }

  createAmbientEffects('petalsContainer', 25);
  createAmbientEffects('vidaiPetals', 20); // Reuse for Vidai


  // --- 3. COUNTDOWN TIMER ---
  const targetDate = new Date('May 11, 2026 00:00:00').getTime();
  
  const timerInterval = setInterval(() => {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
      clearInterval(timerInterval);
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('cd-days').innerText = days.toString().padStart(2, '0');
    document.getElementById('cd-hours').innerText = hours.toString().padStart(2, '0');
    document.getElementById('cd-mins').innerText = mins.toString().padStart(2, '0');
    document.getElementById('cd-secs').innerText = secs.toString().padStart(2, '0');
  }, 1000);


  // --- 4. SCROLL REVEAL (GSAP) ---
  const fadeSections = document.querySelectorAll('.fade-up');
  fadeSections.forEach(section => {
    gsap.fromTo(section, 
      { opacity: 0, y: 40 },
      {
        opacity: 1, 
        y: 0,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
        }
      }
    );
  });

  // Luxury micro-animations for cards + media
  gsap.utils.toArray('.card').forEach(card => {
    gsap.fromTo(
      card,
      { y: 26, opacity: 0, filter: 'blur(6px)' },
      {
        y: 0,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 85%' }
      }
    );
  });

  gsap.utils.toArray('.section-video, .section-image').forEach(media => {
    gsap.fromTo(
      media,
      { y: 18, opacity: 0, scale: 0.98 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: { trigger: media, start: 'top 88%' }
      }
    );
  });

  // --- 5. HENNA SVG DRAW ANIMATION ---
  const handPath = document.querySelector('.hand-path');
  if (handPath) {
    gsap.to(handPath, {
      strokeDashoffset: 0,
      duration: 3,
      ease: 'power1.inOut',
      scrollTrigger: {
        trigger: '.section-mehendi',
        start: 'top 60%',
      }
    });
  }


  // --- 6. PERSONALIZED INVITATION MODAL ---
  const generateBtn = document.getElementById('generateBtn');
  const guestNameInput = document.getElementById('guestName');
  const inviteModal = document.getElementById('inviteModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const cardGuestName = document.getElementById('cardGuestName');
  const downloadBtn = document.getElementById('downloadBtn');
  const whatsappBtn = document.getElementById('whatsappBtn');
  
  generateBtn.addEventListener('click', () => {
    const name = guestNameInput.value.trim();
    if (!name) {
      alert("Please enter your name to generate the invitation. (Developed by adityanegi.in)");
      return;
    }
    
    // Set Name
    cardGuestName.innerText = name;
    
    // Prepare WhatsApp Link
    const waText = encodeURIComponent(`I've been invited to Mansi & Mohit's wedding!\nJoin us on 11-12 May 2026 at Haldwani. 🌸`);
    whatsappBtn.href = `https://wa.me/?text=${waText}`;

    // Show Modal (GSAP or direct classes)
    inviteModal.classList.remove('hidden');

    // Card entrance animation
    const cardElement = document.getElementById('inviteCard');
    if (cardElement) {
      gsap.fromTo(
        cardElement,
        { y: 24, scale: 0.96, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.55, ease: 'power3.out' }
      );
    }
  });

  closeModalBtn.addEventListener('click', () => {
    inviteModal.classList.add('hidden');
  });

  // HTML2CANVAS DOWNLOAD
  downloadBtn.addEventListener('click', () => {
    const cardElement = document.getElementById('inviteCard');
    
    // Temporary apply styles to ensure good capture
    const originalTransform = cardElement.style.transform;
    cardElement.style.transform = 'scale(1)'; // reset scale for clear image
    
    html2canvas(cardElement, {
      scale: 2, // High resolution
      backgroundColor: '#FAF5EF',
      useCORS: true // For the Ganesha image
    }).then(canvas => {
      cardElement.style.transform = originalTransform; // Restore

      const link = document.createElement('a');
      link.download = 'Mansi-Mohit-Invitation.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    });
  });

  // Smooth scroll for any anchor links (if added)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if(target) {
        window.scrollTo({
          top: target.offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });

});
