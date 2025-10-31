const signUpButton = document.getElementById(`signUp`)
const signInButton = document.getElementById(`signIn`)
const container = document.getElementById(`container`)


signUpButton.addEventListener(`click`, () => {
    container.classList.add(`right-panel-active`)
})

signInButton.addEventListener(`click`, () => {
    container.classList.remove(`right-panel-active`)
})
const signUpForm = document.getElementById('signupForm');
const loginForm = document.getElementById('loginForm');

signUpForm.addEventListener('submit', (e) => {
    e.preventDefault(); 
    alert('Account created successfully!');
});

loginForm.addEventListener('submit', (e) => {
    e.preventDefault(); 
    alert('Logged in successfully!');
});
