let modalDiv=document.querySelector(".modal")
let closeBtn=document.querySelector(".modal span")
let btn=document.querySelector("#btn")
btn.addEventListener("click",()=>{
  modalDiv.style.top="5%"
})

closeBtn.addEventListener("click",()=>{
  modalDiv.style.top="-1000px"
})

let iconElement=document.querySelector(".icon")
let navElement=document.querySelector("nav")
let menuStatus=1
iconElement.addEventListener("click",()=>{
    navElement.classList.toggle("showMenu")
    if(menuStatus){
      iconElement.innerHTML=`<i class="fa-solid fa-x "></i>`
      menuStatus=0
    }
    else{
      iconElement.innerHTML=`<i class="fa-solid fa-bars "></i>`
      menuStatus=1
    }
})

// row10 faq

let acquardian01=document.querySelectorAll(".row10question p")

acquardian01.forEach(
  (Element,index)=>{
    Element.addEventListener("click",()=>{

       acquardian01.forEach((e,i)=>{
        if(index!=i){
          e.lastElementChild.innerHTML="+"
          e.nextElementSibling.classList.remove("faqAnswershow")
        }

       })

       if(Element.lastElementChild.innerText=="+"){
         Element.lastElementChild.innerText="-"
       }
       else{
         Element.lastElementChild.innerText="+"
       }
       Element.nextElementSibling.classList.toggle("faqAnswershow");
    }
  )
  }
)

// row12 Faq

let acquardian02=document.querySelectorAll(".row12question p")

acquardian02.forEach(
  (Element,index)=>{
    Element.addEventListener("click",()=>{

       acquardian02.forEach((e,i)=>{
        if(index!=i){
          e.lastElementChild.innerHTML="+"
          e.nextElementSibling.classList.remove("row12faqAnsShow")
        }

       })

       if(Element.lastElementChild.innerText=="+"){
         Element.lastElementChild.innerText="-"
       }
       else{
         Element.lastElementChild.innerText="+"
       }
       Element.nextElementSibling.classList.toggle("row12faqAnsShow");
    }
  )
  }
)

// row13 gallery lightbox

let galleryMid=document.querySelector(".row13Mid")
let galleryOverLayElement=document.querySelector(".row13Overlay")
let lightBoxMid=document.querySelector(".lightbox")
let mainImg=document.querySelector(".lightbox img")
galleryMid.addEventListener("click", (event)=>{
  
  let currentSrc=event.target.src
  console.log("currentSrc")
    if(currentSrc){
      galleryOverLayElement.classList.add(`row13Overlayshow`)
      lightBoxMid.classList.add(`lightboxshow`)
      mainImg.src=currentSrc
    }
});

let hideLightBox =() =>{
  galleryOverLayElement.classList.remove(`row13Overlayshow`)
  lightBoxMid.classList.remove(`lightboxshow`)
};

let closebtn = document.querySelector(".lightbox span");
closebtn.addEventListener("click",hideLightBox)
galleryOverLayElement.addEventListener("click",hideLightBox)