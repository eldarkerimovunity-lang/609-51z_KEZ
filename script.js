const burgerBtn = document.getElementById('burgerBtn');
const closeBtn = document.getElementById('closeBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileOverlay = document.getElementById('mobileOverlay');

function openMenu() {
    mobileMenu.classList.add('mobile-menu--active');
    mobileOverlay.classList.add('mobile-overlay--active');
}

function closeMenu() {
    mobileMenu.classList.remove('mobile-menu--active');
    mobileOverlay.classList.remove('mobile-overlay--active');
}

burgerBtn.addEventListener('click', openMenu);
closeBtn.addEventListener('click', closeMenu);
mobileOverlay.addEventListener('click', closeMenu);

const mobileLinks = mobileMenu.querySelectorAll('a');
for (let i = 0; i < mobileLinks.length; i++) {
    mobileLinks[i].addEventListener('click', closeMenu);
}
