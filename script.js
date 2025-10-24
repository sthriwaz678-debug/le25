function validate(e){
    e.preventDefault();
    const email = document.getElementById('email').value
    const pass = document.getElementById('password').value
    const age = document.getElementById('age').value
    var msgBox = document.getElementById('message')
    let massage = '';
    if (email === ''){
        massage = 'email is necessary'
        msgBox.style.color = 'red';
    } else if (pass === ''){
          massage = 'pass should be atleast 8 characters long'
        msgBox.style.color = 'red';}
        else if (age === ''){
              massage = 'age should be 12-50'
        msgBox.style.color = 'red';
    }
    else{
        massage = 'you have loged in succesfully'
        msgBox.style.color = 'green'
    }
    document.getElementById('message').innerText = massage
}