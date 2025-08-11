const toggleBtn = document.querySelector('.toggle_btn')
const toggleIcon = document.querySelector('.toggle_btn i')
const dropDownMenu = document.querySelector('.dropdown_menu')

toggleBtn.onclick = function () {
    dropDownMenu.classList.toggle('open')
    const isOpen = dropDownMenu.classList.contains('open')

    toggleIcon.classList = isOpen 
        ? 'fa-solid fa-xmark'
        : 'fa-solid fa-bars'
}

const text = "Edbert Christopher"
let index = 0

function typeEffect() {
    if (index < text.length) {
        document.getElementById("typing").innerHTML = text.substring(0, index + 1) + "<span class='cursor'></span>"
        index++
        setTimeout(typeEffect, 500)
    }
}

typeEffect()

function github() {
    window.location.href = "https://github.com/edbert123123"
}

function tiktok() {
   window.location.href = "https://www.tiktok.com/@edbert__b"
}

function ig() {
    window.location.href = ""
}


