'use strict';

const burger = document.querySelector('.burger');

burger.addEventListener('click', () => {
  document.documentElement.classList.toggle('page--with-menu');
  document.body.classList.toggle('page--with-menu');
});
