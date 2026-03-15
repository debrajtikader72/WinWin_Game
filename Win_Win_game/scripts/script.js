async function getRealTime(){
try{
const res=await fetch("https://worldtimeapi.org/api/ip");
const data=await res.json();
return new Date(data.datetime);
}catch(err){
console.error("Time API failed, using local time.");
return new Date();
}
}
async function startRealTimer(){
await getRealTime();
setInterval(()=>{
const now=new Date();
const totalSeconds=3*60;
const elapsed=Math.floor((now.getTime()/1000)%totalSeconds);
const remaining=totalSeconds-elapsed;
const minutes=Math.floor(remaining/60);
const seconds=remaining%60;
const timerEl=document.getElementById("timer");
if(timerEl){
timerEl.textContent=`${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}`;
}
},1000);
}
document.addEventListener("DOMContentLoaded",startRealTimer);
async function fetchIndianDate(){
try{
const response=await fetch("https://worldtimeapi.org/api/timezone/Asia/Kolkata");
const data=await response.json();
const dateTime=new Date(data.datetime);
const formattedDate=dateTime.getFullYear()+""+String(dateTime.getMonth()+1).padStart(2,'0')+""+String(dateTime.getDate()).padStart(2,'0');
document.querySelector(".date-display").textContent=formattedDate;
}catch(error){
console.error("Error fetching date:",error);
document.querySelector(".date-display").textContent="Error loading date.";
}
}
fetchIndianDate();
(function(){
const counterEl=document.querySelector('.counter');
function pad3(n){
return('000'+n).slice(-3);
}
function getIndiaTime(){
const now=new Date();
const utcMs=now.getTime()+(now.getTimezoneOffset()*60000);
const istMs=utcMs+(5*60+30)*60*1000;
return new Date(istMs);
}
function updateCounter(){
const dt=getIndiaTime();
const seconds=dt.getHours()*3600+dt.getMinutes()*60+dt.getSeconds();
const num=Math.floor(seconds/180)%1000;
counterEl.textContent=pad3(num);
}
updateCounter();
setInterval(updateCounter,1000);
})();
let currentDay=null;
function generatePeriodNumber(){
const now=new Date();
const year=now.getFullYear();
const month=String(now.getMonth()+1).padStart(2,"0");
const day=String(now.getDate()).padStart(2,"0");
const dateStr=`${year}${month}${day}`;
if(currentDay!==dateStr){
currentDay=dateStr;
document.querySelector(".period-list").innerHTML="";
}
const minutesSinceMidnight=now.getHours()*60+now.getMinutes();
const counter=Math.floor(minutesSinceMidnight/3);
const counterStr=String(counter).padStart(3,"0");
return dateStr+counterStr;
}
function addPeriod(){
const periodList=document.querySelector(".period-list");
if(!periodList)return;
const newPeriod=generatePeriodNumber();
if(periodList.firstChild&&periodList.firstChild.textContent===newPeriod){
return;
}
const li=document.createElement("div");
li.classList.add("period-list-item");
li.textContent=newPeriod;
periodList.insertBefore(li,periodList.firstChild);
}
addPeriod();
setInterval(addPeriod,10000);