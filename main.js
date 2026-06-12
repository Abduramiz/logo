let btn = document.querySelector(".btn")
let btnlogin = document.querySelector(".btnlogo")
let logo = document.querySelector(".logo__inner")
let del = document.querySelector(".delete")
let moon = document.querySelector(".moon")
let sun = document.querySelector(".sun")
let mode = document.querySelector(".mode")


btn.addEventListener("click", () => {
    logo.style.display = "block"
})

del.addEventListener("click", () => {
    logo.style.display = "none"
})

mode.addEventListener("click", () => {
    document.body.classList.toggle("dart")
})
