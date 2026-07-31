/* ===========================================
   Happy Birthday Anishtha ❤️
=========================================== */

const name = "Anishtha";
const typewriter = document.getElementById("typewriter");

let index = 0;

function typeEffect(){

    if(index < name.length){

        typewriter.innerHTML += name.charAt(index);

        index++;

        setTimeout(typeEffect,180);

    }

}

window.onload = () =>{

    typeEffect();

    createPetals();

};

/* ===========================================
   Falling Cherry Blossoms
=========================================== */

function createPetals(){

    setInterval(()=>{

        const petal=document.createElement("div");

        petal.classList.add("petal");

        petal.innerHTML="🌸";

        petal.style.left=Math.random()*100+"vw";

        petal.style.animationDuration=
        (8+Math.random()*6)+"s";

        petal.style.fontSize=
        (18+Math.random()*14)+"px";

        document.getElementById("petals").appendChild(petal);

        setTimeout(()=>{

            petal.remove();

        },14000);

    },450);

}

/* ===========================================
   Reveal Gift
=========================================== */

const button=document.getElementById("startButton");

button.addEventListener("click",()=>{

    const gift=document.getElementById("giftSection");

    gift.style.display="block";

    gift.scrollIntoView({

        behavior:"smooth"

    });

    launchCelebration();

    button.innerHTML="❤️ Happy Birthday ❤️";

    button.disabled=true;

});

/* ===========================================
   Confetti
=========================================== */

function launchCelebration(){

    confetti({

        particleCount:220,

        spread:180,

        origin:{y:0.6}

    });

    setTimeout(()=>{

        confetti({

            particleCount:120,

            angle:60,

            spread:90,

            origin:{x:0}

        });

    },350);

    setTimeout(()=>{

        confetti({

            particleCount:120,

            angle:120,

            spread:90,

            origin:{x:1}

        });

    },500);

    setTimeout(()=>{

        confetti({

            particleCount:250,

            spread:200,

            origin:{y:.4}

        });

    },900);

}

/* ===========================================
   Floating Hero Animation
=========================================== */

const hero=document.querySelector(".glass");

let direction=1;

setInterval(()=>{

    let y=parseFloat(hero.dataset.y||0);

    if(y>6){

        direction=-1;

    }

    if(y<-6){

        direction=1;

    }

    y+=direction*0.15;

    hero.style.transform=`translateY(${y}px)`;

    hero.dataset.y=y;

},30);

/* ===========================================
   Sparkle Confetti
=========================================== */

setInterval(()=>{

    confetti({

        particleCount:2,

        startVelocity:0,

        gravity:0.12,

        scalar:.6,

        ticks:220,

        origin:{

            x:Math.random(),

            y:Math.random()*0.6

        }

    });

},1200);

/* ===========================================
   Button Glow
=========================================== */

setInterval(()=>{

    if(button.disabled) return;

    button.animate([

        {

            boxShadow:"0 0 0px #ff8fb8"

        },

        {

            boxShadow:"0 0 30px #ff8fb8"

        },

        {

            boxShadow:"0 0 0px #ff8fb8"

        }

    ],{

        duration:1800

    });

},2200);

/* ===========================================
   Image Hover Tilt
=========================================== */

const img=document.querySelector(".giftCard img");

if(img){

    img.addEventListener("mousemove",(e)=>{

        const rect=img.getBoundingClientRect();

        const x=e.clientX-rect.left;

        const y=e.clientY-rect.top;

        const rotateY=((x/rect.width)-0.5)*10;

        const rotateX=((y/rect.height)-0.5)*-10;

        img.style.transform=
        `perspective(800px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale(1.03)`;

    });

    img.addEventListener("mouseleave",()=>{

        img.style.transform=
        "perspective(800px) rotateX(0) rotateY(0) scale(1)";

    });

}