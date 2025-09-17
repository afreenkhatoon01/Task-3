const jokeBtn = document.getElementById('fetch-joke-btn');
    const jokeDisplay = document.getElementById('joke-display');

    jokeBtn.addEventListener('click', async () => {
      jokeDisplay.textContent = 'Loading joke...';
      jokeDisplay.style.color = '#142748ff'; 
      try {
        const res = await fetch('https://api.chucknorris.io/jokes/random');
        if (!res.ok) throw new Error('Network response was not ok');
        const data = await res.json();
        jokeDisplay.textContent = data.value;
      } catch (e) {
        jokeDisplay.textContent = 'Oops! Could not fetch a joke. Please try again.';
        jokeDisplay.style.color = '#dc2626'; 
      }
    });

    
    const carouselContainer = document.getElementById('carousel-container');
    const slides = carouselContainer.querySelectorAll('.carousel-item');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    let currentIndex = 0;

    function updateCarousel() {
      carouselContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
      slides.forEach((slide, i) => {
        const isActive = i === currentIndex;
        slide.setAttribute('aria-hidden', !isActive);
        slide.tabIndex = isActive ? 0 : -1;
      });
    }

    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      updateCarousel();
    });

    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % slides.length;
      updateCarousel();
    });


    setInterval(() => {
      currentIndex = (currentIndex + 1) % slides.length;
      updateCarousel();
    }, 6000);

    
    updateCarousel();