let slideIndex=1;
showSlides(slideIndex);

function plusSlides(n){
    showSlides(slideIndex +=n);
}

function currentSlide(n){
    showSlides(slideIndex=n);
}

function showSlides(n){
    const slides = document.getElementsByClassName("SlidesFades");
    const dot = document.getElementsByClassName("dot");

    if(slides.length === 0) return;
    if(n>slides.length) slideIndex=1;
    if(n<1) slideIndex=slides.length;

    for(let i = 0; i <slides.length; i++){
        slides[i].style.display="none";
    }

    for(let i=0; i<dot.length; i++){
        dot[i].className=dot[i].className.replace(" active", "");
    }

    slides[slideIndex -1].style.display="block";
    if(dot[slideIndex -1]){
        dot[slideIndex -1].className += " active";
    }
}