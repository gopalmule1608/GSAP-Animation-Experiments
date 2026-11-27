window.addEventListener("wheel", (e) => {
    if (e.deltaY > 0) {
        gsap.to("#page2 #marquee", {
            transform: "translateX(-200%)",
            duration: 3,
            repeat: -1,
            ease: "none"
        })

        gsap.to("#marquee img", {
            rotate: 180,
        })
    } else {
        gsap.to("#page2 #marquee", {
            transform: "translateX(0%)",
            duration: 3,
            repeat: -1,
            ease: "none"
        })

        gsap.to("#marquee img", {
            rotate: 0,
        })
    }
})