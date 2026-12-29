const red = document.querySelector(".red");
const green = document.querySelector(".green");
const green1 = document.querySelector(".green1");
const green2 = document.querySelector(".green2");
const h1 = document.querySelector(".h1");
const score = document.querySelector(".score");
const img = document.querySelector(".img");
const img1 = document.querySelector(".img1");
const img2 = document.querySelector(".img2");
const container = document.querySelector(".container");
const h3 = document.querySelector(".h3");
const coin = document.querySelector(".coin");
const coinEarn = document.querySelector(".coin-earn");
const player = document.querySelector(".player");
const back = document.querySelector(".back");
const music = document.querySelector(".music");
const start = document.querySelector(".play");
const bgmusic = document.querySelector(".Music");
const bgsound = document.querySelector(".Sound");
const over = document.querySelector(".audio-over");
const jump = document.createElement("audio");
const coinSound = document.createElement("audio");
const menu = document.querySelector(".menu");
const btn = document.querySelector(".button");
const jumpbtn = document.querySelector(".jump-btn");
const setting = document.querySelector(".setting");
const restart = document.querySelector(".restart");
const again = document.querySelector(".again");

var musicOn=1;
var soundOn=1;
over.volume=0.5;
jump.volume=0.3;
coinSound.volume=0.3;

var right=-50;
var right1=-400;
var right2=-750;
var right3=-175;
var right4=-2;

var down=30;
var Score=0;
var COIN=0;
var cc, ss;

bgsound.addEventListener("click", ()=> {
  soundOn++;
  if(soundOn%2==0){
  bgsound.style.background="url(sound1.png";
  bgsound.style.backgroundSize="contain";
  over.volume = 0;
  jump.volume=0;
  coinSound.volume=0;
  } else {
  bgsound.style.background="url(sound.png";
  bgsound.style.backgroundSize="contain";
  over.volume = 0.5;
  jump.volume=0.3;
  coinSound.volume=0.3;
  }
});

bgmusic.addEventListener("click", ()=> {
  musicOn++;
  if(musicOn%2==0){
  bgmusic.style.background="url(sound1.png";
  bgmusic.style.backgroundSize="contain";
  music.volume = 0;
  } else {
  bgmusic.style.background="url(sound.png";
  bgmusic.style.backgroundSize="contain";
  music.volume = 1;
  }
});

start.addEventListener("click", ()=> {
  
start.style.visibility="hidden";

var dd = setInterval(Dd,50);


setting.addEventListener("click", ()=>{
    clearInterval(ss);
    clearInterval(cc);
    clearInterval(dd);
    menu.style.visibility="visible";
    jumpbtn.style.visibility = "hidden";

});
btn.addEventListener("click", ()=>{
    menu.style.visibility="hidden";
    jumpbtn.style.visibility = "visible";
    dd = setInterval(Dd,50);
    if(down>30){ cc = setInterval(Cc,30); }
    
});

restart.addEventListener("click", ()=>{
  
 restart.style.visibility = "hidden";
 jumpbtn.style.visibility = "visible";
 
 h1.textContent="";
 h3.textContent=``;
 coinEarn.textContent="0";
 again.textContent="";
        
 right=-50;
 right1=-400;
 right2=-750;
 right3=-175;
 right4=-2;
 down=30;
 Score=0;
 COIN=0;
 
 clearInterval(cc);
 clearInterval(ss);
 red.style.bottom="30px";
 dd = setInterval(Dd,50);
 
});

function Dd(){
    music.play();
    
    var position = Math.round(Math.random()*1);
    var position1 = Math.round(Math.random()*1);
    var position2 = Math.round(Math.random()*1);
    var position3 = Math.round(Math.random()*1);

    Score+=1;
    right+=10;
    right1+=10;
    right2+=10;
    right3+=10;
    right4-=5;

    
    score.textContent=`${Score}`;
    green.style.right=`${right}px`;
    green1.style.right=`${right1}px`;
    green2.style.right=`${right2}px`;
    coin.style.right=`${right3}px`;
    back.style.left=`${right4}px`;
    
    if(right4<=-705){
    right4=-2;
    }
    
    if(right>=750){
        position*=50;
        let pos=position+30;
        green.style.bottom=`${pos}px`;
        right=-300;
        if(pos==80){
            img.style.margin='5px 0px 0px -10px';
        } else {
            img.style.margin='-20px 0px 0px -10px';
        }
    }

    if(right1>=750){
        position1*=50;
        let pos1=position1+30;
        green1.style.bottom=`${pos1}px`;
        right1=-300;
        if(pos1==80){
            img1.style.margin='5px 0px 0px -10px';
        } else {
            img1.style.margin='-20px 0px 0px -10px';
        }
    }
    if(right2>=750){
        position2*=50;
        let pos2=position2+30;
        green2.style.bottom=`${pos2}px`;
        right2=-300;
        if(pos2==80){
            img2.style.margin='5px 0px 0px -10px';
        } else {
            img2.style.margin='-20px 0px 0px -10px';
        }
    }
    if(right3>=750){
        position3*=25;
        let pos3=position3+50;
        coin.style.bottom=`${pos3}px`;
        right3=-300;
    }
    const rect = red.getBoundingClientRect();
    const rect2 = green.getBoundingClientRect();
    const rect3 = green1.getBoundingClientRect();
    const rect4 = green2.getBoundingClientRect();
    const rect5 = coin.getBoundingClientRect();
    
    check(rect, rect2, cc, ss, dd);
    check1(rect, rect3, cc, ss, dd);
    check2(rect, rect4, cc, ss, dd);
    
    if (rect.x < rect5.x + rect5.width &&
      rect.x + rect.width > rect5.x &&
      rect.y < rect5.y + rect5.height &&
      rect.y + rect.height > rect5.y
    ) {
      right3=-300;
      COIN+=1;
      setTimeout(()=>{
      position3 *= 25;
      let pos3=position3+50;
      coin.style.bottom = `${pos3}px`;
      }, 1000);
      
      coinEarn.textContent=COIN;
    
      coinSound.src = "Ting_sound_effect(256k).mp3";
    
      container.appendChild(over);
      coinSound.play();
      
      setTimeout(()=> {
      container.removeChild(over);
      }, 1000);
      
    }
}//, 50);


jumpbtn.addEventListener("click", () => {

        jump.src="Jump_sound_effect___No_copyright(256k).mp3";
        
        container.appendChild(jump);
        jump.play();
        
        cc = setInterval(Cc,30);
        
        jumpbtn.style.visibility = "hidden";
        
        setTimeout(()=>{
        jumpbtn.style.visibility = "visible";
        },1080)
 
        
});

function Cc(){
        down+=5;
        red.style.bottom=`${down}px`;

        if(down>=90){
            clearInterval(cc);
            
            ss = setInterval(Ss,60);
              function Ss(){
                down-=5;
                red.style.bottom=`${down}px`;
                    if(down<=30){
                    clearInterval(ss);
                    }
            }//,60);
        }
        }//, 30);


function check(rect, rect2, cc, ss){
    if(rect.x < rect2.x + rect2.width &&
        rect.x + rect.width > rect2.x &&
        rect.y < rect2.y + rect2.height && 
        rect.y + rect.height > rect2.y
    ) {
        restart.style.visibility="visible";
        jumpbtn.style.visibility="hidden";
        h1.textContent="Game Over";
        h3.textContent=`Score: ${Score}`;
        again.textContent="Try Again";
        clearInterval(ss);
        clearInterval(cc);
        clearInterval(dd);
        
        over.play();
    }
}
function check1(rect, rect3, cc, ss){
    if(rect.x < rect3.x + rect3.width &&
        rect.x + rect.width > rect3.x && 
        rect.y < rect3.y + rect3.height && 
        rect.y + rect.height > rect3.y
    ) {
        jumpbtn.style.visibility="hidden";
        restart.style.visibility="visible";
        h1.textContent="Game Over";
        h3.textContent=`Score: ${Score}`;
        again.textContent="Try Again";

        clearInterval(ss);
        clearInterval(cc);
        clearInterval(dd);
        
        over.play();
    } 
}
function check2(rect, rect4, cc, ss){
    if(rect.x < rect4.x + rect4.width &&
        rect.x + rect.width > rect4.x && 
        rect.y < rect4.y + rect4.height && 
        rect.y + rect.height > rect4.y
    ) {
        jumpbtn.style.visibility="hidden";
        restart.style.visibility="visible";
        h1.textContent="Game Over";
        h3.textContent=`Score: ${Score}`;
        again.textContent="Try Again";
        clearInterval(ss);
        clearInterval(cc);
        clearInterval(dd);
        
        over.play();
    } 
}
function check3(rect, rect5){
    if(rect.x < rect5.x + rect5.width &&
        rect.x + rect.width > rect5.x && 
        rect.y < rect5.y + rect5.height && 
        rect.y + rect.height > rect5.y
    ) {
      
      const over = document.createElement("audio");
        
        over.src = "Ting_sound_effect(256k).mp3";
        
        container.appendChild(over);
        over.play();
    
    }
}

});

// PC: scale the game to fit the window
function fitScreen(){
  const s = Math.min(window.innerWidth/700, window.innerHeight/350);
  container.style.setProperty("--scale", s);
}
window.addEventListener("resize", fitScreen);
fitScreen();

// PC: Space or Up arrow to start, jump and retry
document.addEventListener("keydown", (e)=>{
  if(e.code!=="Space" && e.code!=="ArrowUp") return;
  e.preventDefault();
  if(e.repeat || menu.style.visibility==="visible") return;
  if(start.style.visibility!=="hidden") start.click();
  else if(restart.style.visibility==="visible") restart.click();
  else if(jumpbtn.style.visibility!=="hidden") jumpbtn.click();
});
