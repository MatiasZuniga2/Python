/* camelCase */
const loginBtn = document.querySelector("#login-btn");
const closeBtn = document.querySelector("#close_btn");
const popupContainerDisplayNone = document.querySelector(".popup_container_display_none")
const sliderImg1 = document.querySelector("#slider-img-1")
const sliderImg2 = document.querySelector("#slider-img-2")
const slider =document.querySelector(".slider")


loginBtn.addEventListener("click", () => {
    popupContainerDisplayNone.style.display = "block"
})

closeBtn.addEventListener("click", () => {

    popupContainerDisplayNone.style.display = "none"
    

})


let sliderActual = 0;

setInterval( () => {

    sliderActual++;
    if (sliderActual === 5){
        sliderActual = 0;
    }

    slider.style.transform = `translateX(-${
        sliderActual * 20
    }%)`;



}, 2500)









