// Mobile Menu Toggle
const mobileMenu = document.querySelector('.mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

// Menu Category Filtering
const categoryButtons = document.querySelectorAll('.category-btn');
const menuItems = document.querySelectorAll('.menu-item');

categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');

        const category = button.dataset.category;

        menuItems.forEach(item => {
            if (category === 'all' || item.dataset.category === category) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            navLinks.classList.remove('active');
            mobileMenu.classList.remove('active');
        }
    });
});

// Sticky Header
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
        header.classList.remove('scroll-up');
        return;
    }

    if (currentScroll > lastScroll && !header.classList.contains('scroll-down')) {
        // Scroll Down
        header.classList.remove('scroll-up');
        header.classList.add('scroll-down');
    } else if (currentScroll < lastScroll && header.classList.contains('scroll-down')) {
        // Scroll Up
        header.classList.remove('scroll-down');
        header.classList.add('scroll-up');
    }
    lastScroll = currentScroll;
});

// Add to Cart Animation
const addToCartButtons = document.querySelectorAll('.add-to-cart');

addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        button.classList.add('added');
        setTimeout(() => {
            button.classList.remove('added');
        }, 2000);
    });
});

// Form Validation
const orderForm = document.querySelector('#order-form');
if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.querySelector('#name').value;
        const email = document.querySelector('#email').value;
        const phone = document.querySelector('#phone').value;
        
        if (!name || !email || !phone) {
            alert('Please fill in all required fields');
            return;
        }
        
        // Here you would typically send the form data to a server
        alert('Order placed successfully!');
        orderForm.reset();
    });
}

// Image Lazy Loading
document.addEventListener('DOMContentLoaded', () => {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => imageObserver.observe(img));
}); 


function initLocationsMap() {
    var locations = [
      {title: 'Bury: Market St', lat: 53.5928257, lng: -2.2974942},
      {title: 'Chorlton: Wilbraham Rd', lat: 53.442604, lng: -2.276538},
      {title: 'Radcliffe: Blackburn Street', lat: 53.5596884, lng: -2.3262289},
      {title: 'Reddish: Gorton Road', lat: 53.445692, lng: -2.1569388},
      {title: 'Rochdale: Reed Hill', lat: 53.6189188, lng: -2.1568039},
      {title: 'Wythenshawe: Greenbrow Road', lat: 53.3847171, lng: -2.2859729}
    ];
    var center = {lat: 53.5, lng: -2.25};
    var map = new google.maps.Map(document.getElementById('locations-map'), {
      zoom: 10,
      center: center
    });
    locations.forEach(function(loc) {
      new google.maps.Marker({
        position: {lat: loc.lat, lng: loc.lng},
        map: map,
        title: loc.title
      });
    });
  }


  // Hero background slideshow
  const heroSection = document.querySelector('.hero');
  const heroImages = [
    'images/a1.jpg',
    'images/a2.jpg',
    'images/a3.jpg'
  ];
  let heroIndex = 0;
  function setHeroBg() {
    heroSection.style.backgroundImage = `url('${heroImages[heroIndex]}')`;
  }
  setHeroBg();
  setInterval(() => {
    heroIndex = (heroIndex + 1) % heroImages.length;
    setHeroBg();
  }, 4000);




  document.addEventListener('DOMContentLoaded', function() {
    // Open lightbox on image click
    document.querySelectorAll('.gallery-track img').forEach(img => {
      img.addEventListener('click', function() {
        const lightbox = document.getElementById('gallery-lightbox');
        const lightboxImg = document.querySelector('.gallery-lightbox-img');
        lightboxImg.src = this.src;
        lightbox.style.display = 'flex';
      });
    });

    // Close lightbox on cross button click
    document.querySelector('.gallery-lightbox-close').onclick = function() {
      document.getElementById('gallery-lightbox').style.display = 'none';
    };

    // Close lightbox when clicking outside the image
    document.getElementById('gallery-lightbox').onclick = function(e) {
      if (e.target === this) this.style.display = 'none';
    };
  });