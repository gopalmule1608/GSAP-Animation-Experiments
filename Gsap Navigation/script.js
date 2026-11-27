let menu = document.querySelector('nav i');
let close = document.querySelector('.menus i');

var tl = gsap.timeline();

tl.to('.menus', {
    right: "0",
    duration: 0.5,
})

tl.from('.menus h4', {
    x: 300,
    duration: 0.5,
    stagger: 0.1,
    opacity: 0
})

tl.from('.menus i', {
    opacity: 0
})

tl.pause()

menu.addEventListener('click', () => {
    tl.play()
})
close.addEventListener('click', () => {
    tl.reverse()
})