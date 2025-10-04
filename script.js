const bintang = document.querySelectorAll('.star');

for (let i = 0; i < bintang.length; i++) {
  const stars = bintang[i].querySelectorAll('.material-symbols-outlined');
  for (let j = 0; j < stars.length; j++) {
    if (j < 3) {
      stars[j].classList.add('filled');
    }
  }
}

const carousel = document.querySelector(".carousel-wrapper");

function scrollNext() {
  carousel.scrollLeft += carousel.offsetWidth;
}

function scrollPrev() {
  carousel.scrollLeft -= carousel.offsetWidth;
}


