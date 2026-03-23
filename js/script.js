const menuBtn = document.querySelector('.menu__btn');
const menuClose = document.querySelector('.mobile__close-btn');
const menuList = document.querySelector('.menu__mobile');
const menuCloseTop = document.querySelector('.top');


menuBtn.addEventListener('click', () => {
	menuList.classList.add('menu__mobile--open');
});
menuClose.addEventListener('click', () => {
	menuList.classList.remove('menu__mobile--open');
	
});
menuCloseTop.addEventListener('click', () => {
	menuList.classList.remove('menu__mobile--open');
	
});
menuCloseHeader.addEventListener('click', () => {
	menuList.classList.remove('menu__mobile--open');
	
});