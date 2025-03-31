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


let mybutton = document.getElementById("btn-back-to-top");

window.onscroll = function () {
    scrollFunction();
};

function scrollFunction() {
    if (
        document.body.scrollTop > 20 ||
        document.documentElement.scrollTop > 20
    ) {
        mybutton.style.display = "block";
    } else {
        mybutton.style.display = "none";
    }
}

mybutton.addEventListener("click", backToTop);

function backToTop() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
}