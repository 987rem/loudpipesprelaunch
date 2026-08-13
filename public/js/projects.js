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

const the_animation = document.querySelectorAll('.animation')

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('scroll-animation')
        }
        else {
            entry.target.classList.remove('scroll-animation')
        }

    })
},
    {
        threshold: 0
    });
//
for (let i = 0; i < the_animation.length; i++) {
    const elements = the_animation[i];

    observer.observe(elements);
}

// const btn = document.getElementById('action-button');

// const initialText = 'Play';
// const toggledText = 'Pause';

// // Set the initial text
// btn.textContent = initialText;

// btn.addEventListener('click', function handleClick() {
//   if (btn.textContent === initialText) {
//     btn.textContent = toggledText;
//   } else {
//     btn.textContent = initialText;
//   }
// });