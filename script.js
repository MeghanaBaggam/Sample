// console.log('HI GUYS HOW ARE YOU!!');
// alert('js');
//selecting elements
const bt1el=document.querySelector(".bt1");
console.log(bt1el);
console.log("Hello");
const bt2el=document.querySelector(".bt2");
const tit=document.querySelector(".title");
const reset=document.querySelector(".reset");
const bdy=document.querySelector("body");
 
//add event
bt1el.addEventListener("click", () => {
   
   bdy.style.backgroundColor = "yellow";
});
bt2el.addEventListener("click",()=>{
   tit.style.fontSize="90px";
});
reset.addEventListener("click",()=>{
   bdy.style.backgroundColor="";
    tit.style.fontSize="";
});
let currentAudio=null;

document.getElementById("s1").addEventListener("click",()=>{
    if (currentAudio) {
        currentAudio.pause();
    }
currentAudio = new Audio("audio/music1.mp3");
    currentAudio.play();
});
document.getElementById("s2").addEventListener("click",()=>{
    if (currentAudio) {
        currentAudio.pause();
    }
currentAudio = new Audio("audio/music2.mp3");
    currentAudio.play();
});
document.getElementById("s3").addEventListener("click",()=>{
    if (currentAudio) {
        currentAudio.pause();
    }
currentAudio = new Audio("audio/music3.mp3");
    currentAudio.play();
});

let count=0;
const countel=document.getElementById("counter");

document.getElementById("inc").addEventListener("click",()=>{
   count++;
   console.log(count);
   countel.textContent=count;
});
document.getElementById("dec").addEventListener("click",()=>{
   count--;
   console.log(count);
   countel.textContent=count;
});
document.getElementById("incbyten").addEventListener("click",()=>{
  count=count+10;
  console.log(count);
  countel.textContent=count;
});
document.getElementById("res").addEventListener("click",()=>{
   count=0;
   console.log(count);
   countel.textContent=count;
});
//console.log(window);

document.getElementById("btn").addEventListener("click",(e)=>{
    e.preventDefault();
    const val=parseInt(document.getElementById("ageval").value);
    const results=document.getElementById("result");
    results.innerHTML="";
    if(val>=18){
        results.innerHTML="Eligible to vote";
    }
    else if(isNaN(val) || val<0){
        results.innerHTML="please enter valid number";
    }
    else{
        results.innerHTML="Not eligible to vote";
    }

});

document.getElementById("conv").addEventListener("click",(e)=>{
    e.preventDefault();
    const temp=parseInt(document.getElementById("tempval").value);
    const conval=document.getElementById("tempcon").value;
    const res=document.getElementById("vals");
    res.innerHTML="";
if(isNaN(temp)){
    res.innerHTML="please enter correct input";
}
if(conval==="celsius"){
    final=(temp-32)*(5/9);
    res.innerHTML=`${temp}°F is equal to ${final.
            toFixed(2)}°C`;
}
else if(conval==="fahrenheit"){
 final=temp*(9/5)+32;
    res.innerHTML=`${temp}°C is equal to ${final.
            toFixed(2)}°F`;
}
});

document.getElementById("animalbtn").addEventListener("click",(e)=>{
      e.preventDefault();
      const animalName=document.getElementById("animal").value;
      const snd=document.getElementById("sound");
      snd.innerHTML="";
      switch(animalName){
        case "Dog":
            snd.innerHTML="BOWW BOWW";
            break;
      
      case "Cat":
        snd.innerHTML="MEOW MEOW";
        break;
        case "Sheep":
            snd.innerHTML="Baa Baa";
            break;
            default :
             snd.innerHTML="Sorry!! I dont know that animal";
      }
});
const Startcountdown=()=>{
    const input=document.getElementById("coun").value;
    const timerDisplay=document.getElementById("timer");
    const remTime=parseInt(input);
    if(isNaN(remTime) || remTime<0){
        timerDisplay.textContent="please enter valid number";
    }
     // Display initial time
    timerDisplay.textContent=`Time Left ${remTime} seconds`;
    for(let i=remTime;i>=0;i--){
        ((count)=>{
            setTimeout(()=>{
                if(count>0){
                    timerDisplay.textContent=`Time Left ${count} seconds`;
                }
                else{
                    timerDisplay.textContent=`Time is Up`
                }
            },(remTime-count)*1000);
        })(i);
    }
}
document.getElementById("cnt").addEventListener("click",Startcountdown);

// let age=30;
// let country;
// let num=9.99;
// country='India';
// let isStudent=true;  
// let un;
// let n=null;
// console.log(typeof(age));//number
// console.log(typeof(country));//string
// console.log(typeof(num));//number
// console.log(typeof(isStudent));//boolean
// console.log(typeof(un));//undefined
// console.log(typeof(n));//object

// let fruits=['Apple','Mango','Orange'];
// let mixeddata=['Apple',1.678,true,['meghana','yamini']];
// let person={
//     firstname:'Meghana',
//     lastname:'Baggam',
// }
// let amt=100;
// amt=40;
// amt=20;
// console.log(amt);
// let x=8.998;
// let y=6.789
// console.log(x.toFixed(2));
// console.log(y.toFixed(2));
// let str="78";
// console.log(isNaN(str));
// console.log(parseFloat(str));
// console.log(parseInt(str));
// console.log(str);
// //function

// function add(){
//     let a=10;   
// let b=20;
//     console.log(a+b);
// }
// add()
// function sub(a,b){
//     let res=a-b;
//     return res;
// }
// console.log(sub(20,6));
// //function expressions
// const product=function(a,b){
//    let res=a*b;
//    return res;
// }

// let ans=product(3,5);
// console.log(ans);
// //arrow function
// const rem=(a,b)=>a%b;
// console.log(rem(153,10));