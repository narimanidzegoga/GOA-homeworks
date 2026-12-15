const body = document.body
let firstnameerror = document.getElementById("firstnameerror")
let lastnameerror = document.getElementById("lastnameerror")
let emailerror = document.getElementById("emailerror")
let passworderror = document.getElementById("passworderror")
let button = document.getElementById("submit")
let firstname = document.getElementById("firstname")
let lastname = document.getElementById("lastname")
let email = document.getElementById("email")
let password = document.getElementById("password")

button.addEventListener("click" , () => {
    if (firstname.value == ""){
        firstname.style.border = "solid 2px #FF7979";
        firstnameerror.style.display = "block"
    }
    else{
        firstname.style.border = "1px solid #DEDEDE"
        firstnameerror.style.display = "none"
    }

    if (lastname.value == ""){
        lastname.style.border = "2px solid #FF7979";
        lastnameerror.style.display = "block"
    }
    else{
        lastname.style.border = "1px solid #DEDEDE"
        lastnameerror.style.display = "none"
    }
    
    let i = 0
    let isemail = false
    
    while(i < email.value.length) {
        if (email.value[i] == "@") {
            isemail = true

        }
        i++
    }
        
    if (email.value == "" || isemail == false) {
        email.style.border = "2px solid #FF7979"
        emailerror.style.display = "block"
    }
    else{
        email.style.border = "1px solid #DEDEDE"
        emailerror.style.display = "none"
    }
    if (password.value == "") {
        password.style.border = "2px solid #FF7979"
        passworderror.style.display = "block"
    }
    else{
        password.style.border = " 1px solid #DEDEDE"
        passworderror.style.display = "none"
    }
})



