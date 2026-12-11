let toUpper = document.querySelector(".header").children[1];
let toUpperSec = document.querySelector(".header").children[2];
let theFormEle = document.querySelectorAll("label"); 
let statusContainer = document.querySelector(".status-container");
let reference = ['CALLSIGN' , 'EMAIL' ,'PASSWORD'  , 'CONFIRM PASSWORD'];
let statusLabels = ['CALLSIGN' , 'EMAIL' ,'PASSWORD'  , 'CONFIRM' , 'TERMS'];

//upper case
function changeLetters(){
    toUpper.innerHTML = `<span style="color:hsl(77 90% 59%);">${toUpper.textContent[0]}${toUpper.textContent[1]}</span>
    ${toUpper.textContent.slice(2).toUpperCase()}`;
    let newText=toUpperSec.textContent.toUpperCase();
    toUpperSec.innerHTML = `<p style="font-family:Orbitron; text-transform:uppercase; font-size:small; color:hsl(211 18% 68%)">${newText}</p>`

}
changeLetters();

//Status
function fillLabls(){
    for(let i = 0 ; i<reference.length ; i++){
    theFormEle[i].innerHTML = `<span class="sign">></span>  ${reference[i]}`;
}
}
fillLabls();


function fillStatus(){
    for(let index = 0 ; index<statusLabels.length; index++){
        var createContainer = document.createElement("div");
        statusContainer.appendChild(createContainer);
        createContainer.classList.add("menu");
        var createSpan = document.createElement("span");
        var createHorzintol=document.createElement("hr");
        var createStatus = document.createElement("span");
        createSpan.textContent = statusLabels[index];
        createContainer.appendChild(createSpan);
        createContainer.appendChild(createHorzintol);
        createContainer.appendChild(createStatus);
        createStatus.textContent = "Pending";
    }

}
fillStatus();


//Check User input
let theForm = document.querySelector("input[type='text']");
let icon=document.querySelector(".user-icon");
let userName =document.querySelector(".user");
theForm.addEventListener("input",()=>{
const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[_-])[a-zA-Z0-9_-]{3,20}$/;
        if(regex.test(`${theForm.value}`)){
            userName.textContent=theForm.value;
            statusContainer.children[0].children[2].textContent = "OK";
            statusContainer.children[0].children[2].style.color = "hsl(204 60% 97%)";
           
                icon.classList.remove("hide");        
            
            
        }else{
            userName.textContent="UNASSIGED"
             statusContainer.children[0].children[2].textContent = "Pending";
             statusContainer.children[0].children[2].style.color = "hsl(211 18% 68%)";
            
                icon.classList.add("hide");        
                  }

})


//Check email input
let emailForm = document.querySelector("input[type='email']");
let emailIcon = document.querySelector(".email-icon");
emailForm.addEventListener("input",()=>{
    if(emailForm.validity.valid){
        statusContainer.children[1].children[2].textContent = "OK";
        statusContainer.children[1].children[2].style.color = "hsl(204 60% 97%)";
        emailIcon.classList.remove("hide");
    }else{
        statusContainer.children[1].children[2].textContent = "Pending";
        statusContainer.children[1].children[2].style.color = "hsl(211 18% 68%)";
        emailIcon.classList.add("hide");
    }
});






//Toggle Password Visibility
const passwordIn = document.querySelector("#password");
const toggleBtn = document.querySelector(".toggle-password");
const eyeOn = toggleBtn.querySelector(".eye-on");
const eyeOff = toggleBtn.querySelector(".eye-off");

toggleBtn.addEventListener("click", () => {
  const isPassword = passwordIn.type === "password";

  passwordIn.type = isPassword ? "text" : "password";

  // بدّل الأيقونتين
  eyeOn.classList.toggle("hide");
  eyeOff.classList.toggle("hide");

  // لإمكانية الوصول (accessibility)
  toggleBtn.setAttribute(
    "aria-label",
    isPassword ? "Hide password" : "Show password"
  );
});


//Toggle Confirm visability
const confirmInput = document.querySelector("#confirm-password");
const toggleBtnConfirm = document.querySelector(".toggle-confirm");
const confirmIcon=document.querySelector(".confirm-icon");


toggleBtnConfirm.addEventListener("click", () => {
  const isPassword = confirmInput.type === "password";

  confirmInput.type = isPassword ? "text" : "password";

  // بدّل الأيقونتين
  toggleBtnConfirm.children[0].classList.toggle("hide");
  toggleBtnConfirm.children[1].classList.toggle("hide");

  // لإمكانية الوصول (accessibility)
  toggleBtnConfirm.setAttribute(
    "aria-label",
    isPassword ? "Hide password" : "Show password"
  );
});

confirmInput.addEventListener("input",()=>{
    if(confirmInput.value===passwordIn.value){
        confirmIcon.classList.remove("hide");
        statusContainer.children[3].children[2].textContent="Ok";
        statusContainer.children[3].children[2].style.color = "hsl(204 60% 97%)";
    }else{
        confirmIcon.classList.add("hide");
        statusContainer.children[3].children[2].textContent="Pending";
        statusContainer.children[3].children[2].style.color = "hsl(211 18% 68%)";

    }
    
});

//strength Bar
const strengthFill = document.querySelector(".strength-fill");
const strengthText = document.querySelector(".strength-text");

passwordIn.addEventListener("input", () => {
  
   if (passwordIn.value.length <8 ) {
    strengthText.textContent = "";
    strengthFill.style.width = "0";
    strengthFill.style.color =" hsl(211 18% 68%)";
  } else if (passwordIn.value.length >= 12) {
    strengthText.textContent = "Strong";
    strengthText.style.color = "#22c55e";
    strengthFill.style.width = "100%";
    strengthFill.style.backgroundColor = "#22c55e";
  } else if (passwordIn.value.length >= 10) {
    strengthText.textContent = "Medium";
    strengthText.style.color = "#f59e0b";
    strengthFill.style.width = "66%";
    strengthFill.style.backgroundColor = "#f59e0b";
  } else {
    strengthText.textContent = "Weak";
    strengthText.style.color = "#ef4444";
    strengthFill.style.width = "33%";
    strengthFill.style.backgroundColor = "#ef4444";
  }

});

//password Status
let passwordIcon = document.querySelector(".password-icon");
passwordIn.addEventListener("input",()=>{
    if(passwordIn.value.length >= 8){
        passwordIcon.classList.remove("hide");
        statusContainer.children[2].children[2].textContent = "OK";
        statusContainer.children[2].children[2].style.color = "hsl(204 60% 97%)";
    }else{
        passwordIcon.classList.add("hide");
        statusContainer.children[2].children[2].textContent = "Pending";
        statusContainer.children[2].children[2].style.color = "hsl(211 18% 68%)";
    }
});

//Terms and Conditions
let termsCheckbox = document.querySelector("input[type='checkbox']");
termsCheckbox.addEventListener("change", () => {
    if(termsCheckbox.checked){
        statusContainer.children[4].children[2].textContent = "OK";
        statusContainer.children[4].children[2].style.color = "hsl(204 60% 97%)";
    }else{
    statusContainer.children[4].children[2].textContent = "Pending";
    statusContainer.children[4].children[2].style.color = "hsl(211 18% 68%)";
  
}
})



//ACCEPTED LOG IN
// let theSubmit=document.querySelector(".submit");
// let theFormContainer=document.querySelector(".form");
// theSubmit.addEventListener("click",()=>{
//        statusContainer.children.map((e)=>{
//         if(e.children[2]==="Ok"){
//             theFormContainer.innerHTML=`<div class="accepted-container">
//             <img src="./gamer-sign-up-form-main/assets/images/icon-hex-check.svg" />
//             <div class="accept-header">
//             <span>//</span><p>HANDSHAKE COMPLETE</p>
//             </div>
//             <p>Operator ${userName} provisioned. Your Account is Ready</p>
//             <button>COMPLETE TO SIGN IN</button>
//             </div>`
//         }
//        })
// });
const form = document.querySelector("#signup-form");
const theFormContainer = document.querySelector(".form");

const usernameIn = document.querySelector(".user-input");
const emailIn = document.querySelector(".email");
// const passwordIn = document.querySelector("#password");
const confirmIn = document.querySelector("#confirm-password");
const termsIn = document.querySelector(".terms input");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // يمنع الـ reload

  const isValid =
    usernameIn.checkValidity() &&
    emailIn.checkValidity() &&
    passwordIn.value.length >= 8 &&
    confirmIn.value === passwordIn.value &&
    termsIn.checked;

  if (!isValid) {
    form.reportValidity(); // يعرض رسائل الخطأ المدمجة
    return;
  }

  const userName = usernameIn.value.trim();

  theFormContainer.innerHTML = `
    <div class="accepted-container">
      <img src="./gamer-sign-up-form-main/assets/images/icon-hex-check.svg" alt="" />
      <div class="accept-header">
        <span>//</span> <h1>HANDSHAKE COMPLETE</h1>
      </div>
      <p>Operator  <span>${userName}</span>   provisioned. Your Account is Ready</p>
      <button type="button">COMPLETE TO SIGN IN</button>
    </div>`;
});