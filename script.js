const btnE1 = document.querySelector(".btn");
const close = document.querySelector("#cancel");
const trailerrr = document.querySelector(".trailer")
 const video = document.querySelector("video")

btnE1.addEventListener("click",  () => {
    trailerrr.classList.remove("active")
})

close.addEventListener("click", () => {
    trailerrr.classList.add("active")
    video.pause()
})