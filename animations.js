window.sr = ScrollReveal({ 
    reset: false,
    mobile: true
});

sr.reveal('.reveal-left', { 
    duration: 1200, 
    origin: 'left', 
    distance: '50px', 
    delay: 200 
});

sr.reveal('.reveal-right', { 
    duration: 1200, 
    origin: 'right', 
    distance: '50px', 
    delay: 200 
});

sr.reveal('.reveal-up', { 
    duration: 1000, 
    origin: 'bottom', 
    distance: '30px', 
    interval: 200 
});