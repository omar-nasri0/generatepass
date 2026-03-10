let create = document.getElementById('Create')
let pas = document.querySelector('.create')
let copy = document.querySelector('.copy')
let not =document.querySelector('.not')
let finalPass = ""

function RandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min
}

function GenerateRandomLowerCase() {
    return RandomNumber(97, 122)
}

function GenerateRandomUpperCase() {
    return RandomNumber(65, 90)
}

function GenerateRandomNumber() {
    return RandomNumber(48, 57) // FIX
}

function GenerateRandomSpecialChar() {
    return RandomNumber(33, 47)
}

create.addEventListener('click', () => {
    finalPass = ""

    for (let i = 0; i < 35; i++) {
        let ranNumber = RandomNumber(1, 4)

        if (ranNumber === 1)
            finalPass += String.fromCharCode(GenerateRandomLowerCase())
        else if (ranNumber === 2)
            finalPass += String.fromCharCode(GenerateRandomUpperCase())
        else if (ranNumber === 3)
            finalPass += String.fromCharCode(GenerateRandomNumber())
        else
            finalPass += String.fromCharCode(GenerateRandomSpecialChar())
    }
    pas.textContent=finalPass;
})
copy.addEventListener('click' , ()=>{
   if (finalPass.length==0) {
    alert('please generate pass')
   }
   else{
     navigator.clipboard.writeText(finalPass)
    not.textContent+=`${finalPass} cooped`
    not.classList.remove('active')
    setTimeout(() => {
        not.classList.add('active')
    }, 2500);
   }
})

