gsap.registerPlugin(ScrollTrigger);

//variables//
let section = document.getElementById("poem-section");
let mask = document.querySelectorAll(".poem-mask");

let timeline; //variable vacía//

timeline = gsap.timeline({
    scrollTrigger: {
        trigger: section,
        start: "top top", 
        end: "+=2500",
        scrub: true,
        pin:true,
        markers:true,

    }
});

timeline.to(mask,{
    xPercent:101,
    stagger:0.6,
    ease: "none"
})