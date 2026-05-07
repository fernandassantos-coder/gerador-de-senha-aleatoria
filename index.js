const btnElement = document.querySelector(".btn");
const inputElement = document.getElementById("input");
const copyIconElement = document.querySelector(".fa-copy");
const alertContainerElement = document.querySelector(".alert-container");

btnElement.addEventListener("click", ()=>{
    createPassword();
});

copyIconElement.addEventListener("click", ()=>{
    copyPassword();
    if (inputElement.value) {
        alertContainerElement.classList.remove("active");
        setTimeout(()=>{
        alertContainerElement.classList.add("active");
        }, 2000)
    }
});    

function createPassword() {
    const char = "0123456789abcdefghijklmnopqrstuvwxyz!@#$%^&()_+?:{}[]ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const passwordLength = 14;
    let password = "";
    for (let index = 0; index < passwordLength; index++) {
        const randomNum = Math.floor(Math.random () * char.length);
        password += char.substring(randomNum, randomNum + 1);
        
    }
    inputElement.value = password;
    alertContainerElement.innerText = password + " copiado!";
}

function copyPassword() {
    inputElement.select();
    inputElement.setSelectionRange(0, 9999);
    navigator.clipboard.writeText(inputElement.value);
    
}