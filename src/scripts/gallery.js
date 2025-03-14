// const images = Array.from(document.querySelectorAll('img'));

const hov = images.forEach(image => {
    let title = image.getAttribute('title');

    if (title) {
        image.insertAdjacentHTML('afterEnd', `<p class="caption">${title}</p>`);
    }
});

onmouseover = (event) => {
    return hov;
};