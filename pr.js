const LoginInput = document.querySelector('.reg_login')
const PasswordInput = document.querySelector('.reg_password')
const FioInput = document.querySelector('.reg_FIO')
const TelephoneInput = document.querySelector('.reg_telephone')
const MailInput = document.querySelector('.reg_mail')
const button = document.querySelector('.btn')
const users = [
    {
        login: 'Conf2027',      
        password: 'Demo77'
    }
]


button.addEventListener('click', (event)=>{


event.preventDefault()


const user = {
reg_login: LoginInput.value,
reg_password: PasswordInput.value,
reg_FIO: FioInput.value,
reg_telephone: TelephoneInput.value,
reg_mail: MailInput.value
}


users.push(user)
console.log(users)
})


const loginInput = document.querySelector('.login-login')
const passwordInput = document.querySelector('.login-password')
const Button = document.querySelector('.btn')


Button.addEventListener('click', (event) => {


    event.preventDefault()


    const login = loginInput.value
    const password = passwordInput.value


   if (login === 'Conf2027' && password === 'Demo77') {
        
        window.location.href = 'adminis.html'
    } else if (login !== '' && password !== '') {
        
        window.location.href = 'zayavki.html'
    } else {
        alert('Неверный логин или пароль')
    }


})