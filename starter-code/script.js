const passwordlengthInput = document.querySelector("#length"); 
const passwordlength = document.querySelector(".passwordLength");
const copy = document.querySelector("#copy");
const generatedPassword = document.querySelector(".generatedPassword");
const includeLowercase = document.querySelector("#lowercase");
const includeUppercase = document.querySelector("#uppercase");
const includeNumbers = document.querySelector("#numbers");
const includeSymbols = document.querySelector("#symbols");
const btn = document.querySelector(".generate");
const box1 = document.querySelector(".box1");
const box2 = document.querySelector(".box2");
const box3 = document.querySelector(".box3");
const box4 = document.querySelector(".box4");
const passwordStrength = document.querySelector(".strength");
const lowercase = "abcdefghijklmnopqrstuvwxyz";
const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";
let characters = "";

copy.addEventListener("click", async ()=>{
    await navigator.clipboard.writeText(generatedPassword.textContent);
})

btn.addEventListener("click", (event)=>{
    if(includeUppercase.checked && includeLowercase.checked && includeNumbers.checked && includeSymbols.checked){
        characters = uppercase + lowercase + symbols + numbers ;
        passwordGenerator(characters);
    } else if (includeUppercase.checked && includeLowercase.checked && includeNumbers.checked ){
        characters = uppercase + lowercase + numbers ;
        passwordGenerator(characters);
    } else if (includeUppercase.checked && includeLowercase.checked && includeSymbols.checked){
        characters = uppercase + lowercase + symbols ;
        passwordGenerator(characters);
    } else if (includeUppercase.checked && includeNumbers.checked && includeSymbols.checked) {
        characters = uppercase + numbers + symbols;
        passwordGenerator(characters);
    } else if (includeLowercase.checked && includeNumbers.checked && includeSymbols.checked){
        characters = lowercase + numbers + symbols ;
        passwordGenerator(characters);
    } else if (includeUppercase.checked && includeLowercase.checked) {
        characters = uppercase + lowercase;
        passwordGenerator(characters);
    } else if (includeUppercase.checked && includeNumbers.checked){
        characters = uppercase + numbers ;
        passwordGenerator(characters);
    } else if (includeUppercase.checked && includeSymbols.checked){
        characters = uppercase + symbols ;
        passwordGenerator(characters);
    } else if (includeLowercase.checked && includeNumbers.checked){
        characters = lowercase + numbers ;
        passwordGenerator(characters);
    } else if (includeLowercase.checked && includeSymbols.checked){
        characters = lowercase + symbols ;
        passwordGenerator(characters);
    } else if (includeNumbers.checked && includeSymbols.checked){
        characters = numbers + symbols ;
        passwordGenerator(characters);
    } else if (includeUppercase.checked){
        characters = uppercase ;
        passwordGenerator(characters);
    }  else if (includeLowercase.checked){
        characters = lowercase ;
        passwordGenerator(characters);
    }  else if (includeNumbers.checked){
        characters = numbers ;
        passwordGenerator(characters);
    }  else if (includeSymbols.checked){
        characters = symbols ;
        passwordGenerator(characters);
    }
})

async function passwordGenerator (characters){
    passwordlengthInput.addEventListener("input", ()=>{
        const length = Number(passwordlengthInput.value);
        passwordlength.textContent = length;
        let password = "";
        for (let index = 0; index < length; index++) {
            const randomIndex = Math.floor(Math.random()*characters.length);
            const character = characters[randomIndex];
            password += character;
        }
        //console.log(password);
        generatedPassword.textContent = password;

        let lengthScore;
        let varietyScore = 0 ;
        if (password.length < 8) {
          lengthScore = 1;
        } else if (password.length < 12) {
            lengthScore = 2;
        } else if (password.length < 16) {
            lengthScore = 3;
        } else {
        lengthScore = 4;
        }

        if (/[a-z]/.test(password)) varietyScore++;
        if (/[A-Z]/.test(password)) varietyScore++;
        if (/[0-9]/.test(password)) varietyScore++;
        if (/[^a-zA-Z0-9]/.test(password)) varietyScore++;

        const totalScore = lengthScore + varietyScore;

        if (totalScore <= 3) {
            strength = "Weak";
            box1.style.backgroundColor = "yellow";
        } else if (totalScore <= 5) {
            strength = "Medium";
            box1.style.backgroundColor = "yellow";
            box2.style.backgroundColor = "yellow";
        } else if (totalScore <= 7) {
            strength = "Strong";
            box1.style.backgroundColor = "yellow";
            box2.style.backgroundColor = "yellow";
            box3.style.backgroundColor = "yellow";
        } else {
            strength = "Very Strong";
            box1.style.backgroundColor = "yellow";
            box2.style.backgroundColor = "yellow";
            box3.style.backgroundColor = "yellow";
            box4.style.backgroundColor = "yellow";
        }
        passwordStrength.textContent = strength;
    });
    }
