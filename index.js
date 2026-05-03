//DOMS
let time = document.getElementById("time");
let startbutton = document.getElementById("button1");
let stopbutton = document.getElementById("button2");
let pausebutton = document.getElementById("button3");
let modal = document.getElementById("modal");
let modalBtn = document.getElementById("modalBtn");
let state = document.getElementById("state");
let modalTxt = document.getElementById("modalTxt");
let minUp = document.getElementById("minUp");
let minDown = document.getElementById("minDown");
let secUp = document.getElementById("secUp");
let secDown = document.getElementById("secDown");
let time2 = document.getElementById("time2");
let timermodal = document.getElementById("timermodal");
let timermodalTxt = document.getElementById("timermodalTxt");
let saveBtn = document.getElementById("saveBtn");
let minUp2 = document.getElementById("minUp2");
let minDown2 = document.getElementById("minDown2");
let secUp2 = document.getElementById("secUp2");
let secDown2 = document.getElementById("secDown2");
let settingsBtn = document.getElementById("settingsBtn");
let settingsmodal = document.getElementById("settingsmodal");
let savesettingsBtn = document.getElementById("savesettingsBtn");
let themes = document.getElementById("themes");
let pageContent = document.getElementById("pageContent");

//VARIABLES
let remainingtime = 25*60;
let isActive = false; 
let timerID;
let alarm;
let currentState = true; //true for working time, false for break time
let workTime = 25*60;
let breakTime = 5*60;
let clicked = 0;
let currenttheme = "originaltheme";
let storagetheme = localStorage.getItem("themes");
let currentsound = "https://actions.google.com/sounds/v1/alarms/beep_short.ogg";
let storagesound = localStorage.getItem("sounds");
let storagevolume = localStorage.getItem("volume");


//INITIAL STATE
if(isActive){
    stopbutton.disabled = false;
    pausebutton.disabled = false;
}
else{
    stopbutton.disabled = true;
    pausebutton.disabled = true;
}

if(storagetheme!=null){
    document.body.className = storagetheme;
    themes.value = storagetheme;
}
else{
    document.body.className = "originaltheme";
    themes.value = "originaltheme";
}

alarm = new Audio("https://actions.google.com/sounds/v1/alarms/beep_short.ogg");
alarm.loop = true;
if(storagesound!=null){
    alarm.src = storagesound;
    sounds.value = storagesound;
}
else{
    alarm.src = "https://actions.google.com/sounds/v1/alarms/beep_short.ogg";
    sounds.value = "https://actions.google.com/sounds/v1/alarms/beep_short.ogg";
}

if(storagevolume!=null){
    alarm.volume = parseFloat(storagevolume);
    document.getElementById("volumeSlider").value = storagevolume;
}
else{
    alarm.volume = 0.5;
    document.getElementById("volumeSlider").value = 0.5;
}

//EVENTLİSTENERS
startbutton.addEventListener("click", function() {
    if(isActive == false){
        timer();
    }
    startbutton.disabled = true;
    stopbutton.disabled = false;
    pausebutton.disabled = false;
});
stopbutton.addEventListener("click", function() {
    pausebutton.textContent = "Pause";
    isActive = false;
    clearInterval(timerID);

    document.title = "Focus - Pomodoro Timer";

    if(currentState){
        remainingtime = workTime;
    }
    else{
        remainingtime = breakTime;
    }

    convertor(remainingtime);
    
    startbutton.disabled = false;
    minUp.disabled = false;
    minDown.disabled = false;
    secUp.disabled = false;
    secDown.disabled = false;
    stopbutton.disabled = true;
    pausebutton.disabled = true;
});
pausebutton.addEventListener("click", function() {
    if(isActive){
        isActive = false;
        clearInterval(timerID);
        pausebutton.textContent = "Resume";
        document.title = formatTime(remainingtime) +" "+ "Stopped";
    }
    else if(!isActive){
        timer();
    }
});
modalBtn.addEventListener("click", function(){
    isActive = false;
    modal.style.display = "none";
    alarm.pause();
    alarm.currentTime = 0;

    startbutton.disabled = false;
    stopbutton.disabled = true;
    pausebutton.disabled = true;
    minUp.disabled = false;
    minDown.disabled = false;
    secUp.disabled = false;
    secDown.disabled = false;

    if(currentState){
        currentState = false;
        state.textContent = "Break Time";
        remainingtime = breakTime;
    }
    else{
        currentState = true;
        state.textContent = "Working Time";
        remainingtime = workTime;
    }
    convertor(remainingtime);
});

//main timer arrow buttons
minUp.addEventListener("click", function(){
    if(!isActive && remainingtime + 60 <= 3600){
        remainingtime += 60;
        if(currentState == true) {
            workTime = remainingtime;
        } 
        else{
            breakTime = remainingtime;
        }
        convertor(remainingtime);
    }
});
minDown.addEventListener("click", function(){
    if(!isActive && remainingtime >= 60){
        remainingtime -= 60;
        if(currentState == true) {
            workTime = remainingtime;
        }
        else{
            breakTime = remainingtime;
        }
        convertor(remainingtime);
    }
});
secUp.addEventListener("click", function(){
    if(!isActive && remainingtime < 3600){
        remainingtime += 1;
        if(currentState == true) {
            workTime = remainingtime;
        } 
        else{
            breakTime = remainingtime;
        }
        convertor(remainingtime);
    }
});
secDown.addEventListener("click", function(){
    if(!isActive && remainingtime > 0){
        remainingtime -= 1;
        if(currentState == true) {
            workTime = remainingtime;
        } 
        else{
            breakTime = remainingtime;
        }
        convertor(remainingtime);
    }
});

//open timermodal
time2.addEventListener("click", function(){
    document.querySelector(".settingsBtn").disabled = true;
    if(timermodal.style.display === "flex") return;
    let rect = time2.getBoundingClientRect();
    let modalWidth = 260;
    let modalHeight = 150;

    timermodal.style.transition = "none";
    timermodal.style.display = "flex";
    timermodal.style.opacity = "0";
    timermodal.style.transform = "scale(0.5)";
    timermodal.style.transformOrigin = "bottom center";
    timermodal.style.width = modalWidth + "px";
    timermodal.style.height = modalHeight + "px";
    timermodal.style.top = (rect.top + rect.height / 2 - modalHeight / 2) + "px";
    timermodal.style.left = (rect.left + rect.width / 2 - modalWidth / 2) + "px";

    if(currentState){
        miniConvertor(breakTime);
    } else {
        miniConvertor(workTime);
    }

    setTimeout(function() {
        timermodal.style.transition = "opacity 0.25s ease, transform 0.25s ease";
        timermodal.style.opacity = "1";
        timermodal.style.transform = "scale(1)";
    }, 50);
});
//close timermodal
saveBtn.addEventListener("click", function(){
    document.querySelector(".settingsBtn").disabled = false;
    timermodal.style.transition = "opacity 0.2s ease, transform 0.2s ease";
    timermodal.style.opacity = "0";
    timermodal.style.transformOrigin = "bottom center";
    timermodal.style.transform = "scale(0.5)";
    setTimeout(function() {
        timermodal.style.display = "none";
        timermodal.style.opacity = "1";
        timermodal.style.transform = "scale(1)";
    }, 200);
});

//mini timer arrow buttons
minUp2.addEventListener("click", function(){
        
        if(currentState == true && breakTime + 60 <= 3600) {
            breakTime += 60
            miniConvertor(breakTime);
        } 
        else if(currentState == false && workTime + 60 <= 3600){
            workTime += 60
            miniConvertor(workTime);
        }
        convertor(remainingtime);
        
   
});
minDown2.addEventListener("click", function(){
    
        if(currentState == true && breakTime >= 60) {
            breakTime -= 60
            miniConvertor(breakTime);
        } 
        else if(currentState == false && workTime >= 60){
            workTime -= 60
            miniConvertor(workTime);
        }
        convertor(remainingtime);

});
secUp2.addEventListener("click", function(){
    console.log("secUp2");
        if(currentState == true  && breakTime < 3600) {
            breakTime ++;
            miniConvertor(breakTime);
        } 
        else if(currentState == false && workTime < 3600){
            workTime ++;
            miniConvertor(workTime);
        }
        convertor(remainingtime);
    
});
secDown2.addEventListener("click", function(){
        console.log("secDown2");
        if(currentState == true  && breakTime > 0) {
            breakTime --;
            miniConvertor(breakTime);
        } 
        else if(currentState == false && workTime > 0){
            workTime --;
            miniConvertor(workTime);
        }
        convertor(remainingtime);

});

//settings modal
settingsBtn.addEventListener("click", function(){
    settingsmodal.style.display = "flex";
    pageContent.classList.add('blurred');
});
savesettingsBtn.addEventListener("click", function(){
    settingsmodal.style.display = "none";
    pageContent.classList.remove('blurred');

    //themes setting
    currenttheme = themes.value;
    localStorage.setItem("themes", currenttheme);
    document.body.className = currenttheme;

    //sounds setting
    currentsound = sounds.value;
    localStorage.setItem("sounds",currentsound);
    alarm.src = currentsound;

    //volume setting
    let currentvolume = document.getElementById("volumeSlider").value;
    localStorage.setItem("volume",currentvolume);
    alarm.volume = parseFloat(currentvolume);
    
});
volumeSlider.addEventListener("input", function(){
    alarm.volume = parseFloat(document.getElementById("volumeSlider").value);
    alarm.src = currentsound;
    alarm.loop = false;
    alarm.play();
    setTimeout(function(){
        alarm.pause();
        alarm.currentTime = 0;
    },2000);
});
sounds.addEventListener("change", function(){
    currentsound = sounds.value;
    alarm.src = currentsound;
    alarm.loop = false;
    alarm.play();
});

//Functions
function timer(){
    pausebutton.textContent = "Pause";
    isActive = true;
        timerID = setInterval(function() { 
        remainingtime--;
        convertor(remainingtime);

        let tabIcon = (currentState) ? "🍅" : "☕";
        document.title = tabIcon + " " + formatTime(remainingtime);

        if(remainingtime <= 0){
            clearInterval(timerID);
            isActive = false;
            
            startbutton.disabled = false;
            stopbutton.disabled = true;
            pausebutton.disabled = true;
            minUp.disabled = true;
            minDown.disabled = true;
            secUp.disabled = true;
            secDown.disabled = true;

            modal.style.display = "flex";
            alarm.loop = true;
            alarm.play();

            if(currentState){
                modalTxt.textContent = "Time's Up! You should take a break."
                modalBtn.textContent = "Take a Break"
                remainingtime = breakTime;
            }
            else{
                modalTxt.textContent = "Time's Up! You should get back to work."
                modalBtn.textContent = "Let's work!"
                remainingtime = workTime;
            }
            convertor(remainingtime);
        }
        }, 1000);
}

function convertor(i){
    //main timer display
    time.textContent = formatTime(i);
    
    //mini timer display
    if(currentState){
        let otherTime = breakTime;
        time2.textContent = formatTime(otherTime);
    }
    else{
        let otherTime = workTime;
        time2.textContent = formatTime(otherTime);
    }
}

function formatTime(i){
    let minute = parseInt(i / 60);
    let second = (i % 60);

    if(minute<10){
        minute = ("0"+minute).toString();
    }
    if(second<10){
        second = ("0"+second).toString();
    }
    let fulltime = (minute +":"+second).toString();

    return fulltime;
}

function miniConvertor(i){
    timermodalTxt.textContent = formatTime(i);
}
