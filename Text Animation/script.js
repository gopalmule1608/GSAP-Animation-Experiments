function createTheTxt() {
    let h1 = document.querySelector('h1');
    let cuttedText = h1.textContent.split('');

    let clutter = "";
    let halfText = cuttedText.length / 2

    cuttedText.forEach((e, idx) => {
        if (idx < halfText) {
            clutter += `<span class="a">${e}</span>`;
        } else {
            clutter += `<span class="b">${e}</span>`;
        }
    });
    h1.innerHTML = clutter;
}

createTheTxt()

gsap.from("h1 .a", {
    y: 80,
    duration: 0.6,
    delay: 0.5,
    opacity: 0,
    stagger: 0.2
})

gsap.from("h1 .b", {
    y: 80,
    duration: 0.6,
    delay: 0.5,
    opacity: 0,
    stagger: -0.2,
})