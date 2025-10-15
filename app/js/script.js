const root = document.documentElement;
const sections = document.querySelectorAll('.section')
const secBtns = document.querySelectorAll('.controls');
const secBtn = document.querySelectorAll('.control');
const allSections = document.querySelector('.main-content')
const toggleBtn = document.querySelector('input[type=checkbox]');

function pageTransitions() {
    for(let i = 0; i < secBtn.length; i++){
        secBtn[i].addEventListener('click', function(){
            let currentBtn = document.querySelectorAll('.active-btn');
            currentBtn[0].className = currentBtn[0].className.replace('active-btn', '');
            this.className += ' active-btn';
        })
    }
    
    allSections.addEventListener('click', (e) =>{
        const data = e.target.dataset.id;
        if(data) {
            secBtns.forEach((btn) => {
                btn.classList.remove('active')
            })

             sections.forEach ((section) => {
                section.classList.remove('active')
            }) 

            e.target.classList.add('active')

            
           const element = document.getElementById(data);
            element.classList.add('active')
        }

    })


}

pageTransitions();


function toggleTheme() {

     toggleBtn.addEventListener('change', (e)=>{
            if (e.target.checked) {
                root.setAttribute('data-theme' , 'dark');
            } else {
            root.setAttribute('data-theme' , 'light');
            }
        }) 

       
    toggleBtn.addEventListener('change', (e)=>{
            if (e.target.checked) {
                root.setAttribute('data-theme' , 'dark');
                localStorage.setItem('theme', 'dark');
            } else {
            root.setAttribute('data-theme' , 'light');
            localStorage.setItem('theme', 'light');
            }
        }) 


    const savedTheme = localStorage.getItem('theme');
    if(savedTheme) {
        root.setAttribute('data-theme', savedTheme);

        toggleBtn.checked = savedTheme === 'dark';

    }
     


}

toggleTheme();


const slider = document.querySelector('.slider');
const slides = document.querySelector('.slides');
const images = document.querySelectorAll('.slides img');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const dotsContainer = document.querySelector('.dots');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');


let index = 0;
let dots = [];

images.forEach((_,i) => {
  const dot = document.createElement('span');
  dot.classList.add('dot');
  if(i === 0) dot.classList.add('active');
  dot.addEventListener('click', () => {
    showSlide(i);
    resetAutoSlide();
  })

  dotsContainer.appendChild(dot);
  dots.push(dot);
})

  function showSlide(i) {
  if(i < 0) index = images.length - 1;
  else if(i >= images.length) index = 0;
  else index = i;

  const slideWidth = slider.clientWidth;
  slides.style.transform = `translateX(${-index * slideWidth}px)`;
  updateDots();
}

function updateDots() {
  dots.forEach(dot => dot.classList.remove('active'));
  dots[index].classList.add('active');
}

prevBtn.addEventListener('click', () => {
  showSlide(index - 1);
  resetAutoSlide();
})

nextBtn.addEventListener('click', () => {
  showSlide(index + 1);
  resetAutoSlide();
})


 let startX = 0;
    slides.addEventListener("touchstart", (e) => startX = e.touches[0].clientX);
    slides.addEventListener("touchend", (e) => {
      let endX = e.changedTouches[0].clientX;
      if (startX - endX > 50) {
        showSlide(index + 1);
        resetAutoSlide();
      }
      if (endX - startX > 50) {
        showSlide(index - 1);
        resetAutoSlide();
      }
    });

 
/*   let autoSlide = setInterval (() => {
    showSlide (index + 1);
  }, 10000);


  function resetAutoSlide() {
     clearInterval(autoSlide);
      autoSlide = setInterval(() => {
        showSlide(index - 1);
      }, 10000);
  } */
    

    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle("active");
    });



const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      /* obs.unobserve(target.entries); */
    } else {
      entry.target.classList.remove("show")
    }
  });
}, { threshold: 0.1 });

reveals.forEach(el => observer.observe(el));

