const body = document.body;
const falling = document.getElementById('falling');

window.addEventListener('keydown', (colorchange));


function colorchange( element) {
        const backgroundColor = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;
        element.style.backgroundColor = backgroundColor;
        console.log(backgroundColor);
}

function coolDown(element) {
    const currentColor = window.getComputedStyle(element).backgroundColor;
    

    const rgb = currentColor.match(/\d+/g);

    if (rgb) {
        let r = parseInt(rgb[0]);
        let g = Math.max(0, parseInt(rgb[1]) + 3);
        let b = Math.max(0, parseInt(rgb[2]) + 3);

        element.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    }
}

    function redder(element) {

    const currentColor = window.getComputedStyle(element).backgroundColor;
    

    const rgb = currentColor.match(/\d+/g);

    if (rgb) {
        let r = parseInt(rgb[0]);
        let g = Math.max(0, parseInt(rgb[1]) - 8);
        let b = Math.max(0, parseInt(rgb[2]) - 8);

        element.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    }
}



document.addEventListener('mousemove', (e) => {

    const currentColor = window.getComputedStyle(falling).backgroundColor;
    const rgb = currentColor.match(/\d+/g);
    const currentRed = rgb ? parseInt(rgb[0]) : 0;

    if (currentRed > 245) {
        return; 
    }

    const pos = falling.getBoundingClientRect();
    const centerX = pos.left + pos.width / 2;
    const centerY = pos.top + pos.height / 2;

    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;
    const distance = Math.hypot(deltaX, deltaY);

    if (distance < 60) {
        const currentLeft = falling.offsetLeft;
        const currentTop = falling.offsetTop;

        const escapeX = deltaX > 0 ? currentLeft - 10 : currentLeft + 10;
        const escapeY = deltaY > 0 ? currentTop - 10 : currentTop + 10;

        falling.style.left = `${escapeX}px`;
        falling.style.top = `${escapeY}px`;


        redder(falling);

        console.log(`Element moved to X: ${escapeX}px, Y: ${escapeY}px`);
    }
});

setInterval(() => {
    coolDown(falling);
}, 100);