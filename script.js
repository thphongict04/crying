const box = document.querySelector('.box');
const registerLink = document.querySelector('.register-link');
const loginLink = document.querySelector('.login-link');
registerLink.addEventListener('click', () => {
    box.classList.add('.animate-logIn');
    box.classList.remove('.animate-register');
});
loginLink.addEventListener('click', () => {
    box.classList.add('.animate-register');
    box.classList.remove('.animate-logIn');
});