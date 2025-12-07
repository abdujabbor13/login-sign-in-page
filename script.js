const api = axios.create({
  baseURL: 'https://6915c7f4465a9144626d8feb.mockapi.io/getValue'
})

const cardResult = document.getElementById('card-result')

const emailInp = document.getElementById('email')
const passwordInp = document.getElementById('password')
const againPasswordInp = document.getElementById('again-password')

// POST REQUEST
function addMessage() {
  const email = emailInp.value.trim()
  const password = passwordInp.value.trim()
  const againPassword = againPasswordInp.value.trim()


  if (!email || !password || !againPassword) {
    cardResult.textContent = 'Please enter complete information.'
    cardResult.style.color = 'red'
  } else {
    cardResult.textContent = 'Congratulations, you have successfully completed your registration.'
    cardResult.style.color = 'green'
  }

  if (password !== againPassword) {
    cardResult.textContent = 'Enter the password correctly.'
    cardResult.style.color = 'red'
    return
  }

  const newMessage = {
    email: emailInp.value.trim(),
    password: passwordInp.value.trim(),
    againPassword: againPasswordInp.value.trim()
  }

  api.post('/', newMessage)
    .then(() => {
      emailInp.value = "";
      passwordInp.value = "";
      againPasswordInp.value = "";
    })
    .catch(err => {
      console.error("POST error:", err);
    });
}

const loginEmailInp = document.getElementById('login-email')
const loginPasswordInp = document.getElementById('login-password')
const showStatus = document.getElementById('status')


// GET REQUEST
function getMessage() {
  const loginEmail = loginEmailInp.value.trim()
  const loginPassword = loginPasswordInp.value.trim()

  if (!loginEmail || !loginPassword) {
    cardResult.textContent = 'Please enter complete information.'
    cardResult.style.color = 'red'
    return
  }

  api.get('/')
  .then(res => {
    const data = res.data
    const status = res.status

    const foundUser = data.find(item =>
      item.email === loginEmail && item.password === loginPassword
    );

    if(foundUser){
        cardResult.textContent = 'You have successfully logged in.'
        showStatus.textContent = status
        cardResult.style.color = 'green'
        loginEmailInp.value = ''
        loginPasswordInp.value = ''
      } else {
        cardResult.textContent = 'You could not log in.'
        cardResult.style.color = 'red'
        loginEmailInp.value = ''
        loginPasswordInp.value = ''
      }
    })
}