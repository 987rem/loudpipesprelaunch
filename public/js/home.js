
//HERO SLIDER
var imgs = ['../imgs/heroslide1.jpg', '../imgs/heroslide2.jpg', '../imgs/heroslide3.jpg'];
var nxtimg = 1; // layer A already shows imgs[0], so start at 1
var showingA = true;

// Set the first image on layer A
$('.hero-layer-a').css('background-image', 'url("' + imgs[0] + '")');

slider();

function slider() {
    if (nxtimg >= imgs.length) { nxtimg = 0; }

    var $current = $(showingA ? '.hero-layer-a' : '.hero-layer-b');
    var $next = $(showingA ? '.hero-layer-b' : '.hero-layer-a');

    // Preload the next image onto the hidden layer
    $next.css('background-image', 'url("' + imgs[nxtimg++] + '")');

    // Crossfade: hidden layer fades in, current layer fades out, simultaneously
    $next.stop().animate({ opacity: 1 }, 1200);
    $current.stop().animate({ opacity: 0 }, 1200, function () {
        showingA = !showingA;
        setTimeout(slider, 6500);
    });
}

//HSUB TYPING ANIMATION
// Add, remove, or edit these entries as needed
var entries = ['Celtic Music Artist', 'Competitive Bagpiper', 'Celtic Rocker'];

var entryIndex = 0;
var charIndex = 0;
var isDeleting = false;

var typeSpeed = 100;      // ms per character when typing
var deleteSpeed = 50;     // ms per character when deleting
var holdDelay = 1500;     // pause after a word is fully typed
var nextDelay = 400;      // pause after a word is fully deleted

var textEl = document.getElementById('herosub');

function type() {
    var currentWord = entries[entryIndex];

    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    textEl.textContent = currentWord.substring(0, charIndex);

    var delay = isDeleting ? deleteSpeed : typeSpeed;

    if (!isDeleting && charIndex === currentWord.length) {
        // Word fully typed, pause before deleting
        delay = holdDelay;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        // Word fully deleted, move to next entry
        isDeleting = false;
        entryIndex = (entryIndex + 1) % entries.length;
        delay = nextDelay;
    }

    setTimeout(type, delay);
}

type();

//SECTION SCROLL ANIMATION - add animation class back to sections after fix is found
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
