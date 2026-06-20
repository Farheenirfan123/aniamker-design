const swiper = new Swiper('.mySwiper', {
  effect: 'coverflow',
  grabCursor: true,
  centeredSlides: true,
  slidesPerView: 5,
  loop: true,
  initialSlide: 8, // Beech wali slide se start karein

  coverflowEffect: {
    rotate: 25,
    stretch: 0,  // Gap adjust karne ke liye isay -80 se -100 ke darmiyan rakhein
    depth: 200,
    modifier: 1,
    slideShadows: false,
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true, // Dots par click karke slide change hogi
  },
   breakpoints: {
        576: {
            slidesPerView: 1,
        },
        768: {
            slidesPerView: 3,
        },
        992: {
            slidesPerView: 4,
        },
        1200: {
            slidesPerView: 5,
        }
    }
  
});

window.addEventListener("scroll", function () {
    let navbg = document.getElementById("nav-scroll");

    if (window.scrollY > 50) {
        navbg.style.backgroundColor = "blueviolet";
       

    } else {
        navbg.style.backgroundColor = "transparent";

    }
    
});

AOS.init({
    duration: 600,   // animation speed (ms) - fast & smooth
    easing: 'ease-out-cubic',
    once: true,      // animate only once, no repeat lag on scroll
    offset: 80,      // trigger a bit earlier
    delay: 0
});