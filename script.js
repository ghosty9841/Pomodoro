// html tags

let Pomodoro=document.getElementById("Pomodoro");
let Break=document.getElementById("Break");
let timer=document.getElementById("timer");
let Start=document.getElementById("Start");
let Fast_frwd=document.getElementById("Fast_frwd");
let msg=document.getElementById("msg");

//  flags
let state="pomodoro";
let run=false;
let seconds=1500;
let interval=null;
let minutes=0;
let sec;
let final;

// functions

function updatetime() {
    seconds--;
    minutes=Math.floor(seconds / 60);
    sec=seconds % 60;
    final=`${minutes}:${sec.toString().padStart(2,"0")}`;
    timer.textContent = final;
    if (seconds <= 0) {
        clearInterval(interval);
        interval = null;
        Fast_frwd.hidden=true;
        if(state=="pomodoro"){
            seconds=300;
            minutes=Math.floor(seconds / 60);
            sec=seconds % 60;
            final=`${minutes}:${sec.toString().padStart(2,"0")}`;
            timer.textContent = final;
            msg.textContent="Time for a break!";
            Start.textContent="Start";
            run=false;
            state="break";
            Fast_frwd.hidden=true;
            clearInterval(interval);
            interval=null;       
        }
        else{
            state="pomodoro";
            seconds=1500;
            minutes=Math.floor(seconds / 60);
            sec=seconds % 60;
            final=`${minutes}:${sec.toString().padStart(2,"0")}`;
            timer.textContent = final;
            msg.textContent="Time to focus!";
            Start.textContent="Start";
            run=false;
            Fast_frwd.hidden=true;
            clearInterval(interval);
            interval=null;
        }
    }
}


// Events

Pomodoro.addEventListener("click",function(){
    state="pomodoro";
    seconds=1500;
    minutes=Math.floor(seconds / 60);
    sec=seconds % 60;
    final=`${minutes}:${sec.toString().padStart(2,"0")}`;
    timer.textContent = final;
    msg.textContent="Time to focus!";
    Start.textContent="Start";
    run=false;
    Fast_frwd.hidden=true;
    clearInterval(interval);
    interval=null;
});

Break.addEventListener("click",function(){
    seconds=300;
    minutes=Math.floor(seconds / 60);
    sec=seconds % 60;
    final=`${minutes}:${sec.toString().padStart(2,"0")}`;
    timer.textContent = final;
    msg.textContent="Time for a break!";
    Start.textContent="Start";
    run=false;
    state="break";
    Fast_frwd.hidden=true;
    clearInterval(interval);
    interval=null;
});

Start.addEventListener("click",function(){
    if (!run){
    Start.textContent="Stop";
    run=true;
    interval=setInterval(() => {
        updatetime();
    }, 1000);

    }
    else{
        Start.textContent="Start";
        run=false;
        clearInterval(interval);
        interval=null;
        minutes=Math.floor(seconds / 60);
        sec=seconds % 60;
        final=`${minutes}:${sec.toString().padStart(2,"0")}`;
        timer.textContent = final;
    }
    Fast_frwd.hidden=false;
});

Fast_frwd.addEventListener("click",function(){
    if (state=="pomodoro"){
        state="break";
        seconds=300;
        minutes=Math.floor(seconds / 60);
        sec=seconds % 60;
        final=`${minutes}:${sec.toString().padStart(2,"0")}`;
        timer.textContent = final;
        msg.textContent="Time for a break!";
        Start.textContent="Start";
        run=false;
        clearInterval(interval);
        interval=null;
        
    }
    else{
        state="pomodoro"
        seconds=1500;
        minutes=Math.floor(seconds / 60);
        sec=seconds % 60;
        final=`${minutes}:${sec.toString().padStart(2,"0")}`;
        timer.textContent = final;
        msg.textContent="Time to focus!";
        Start.textContent="Start";
        run=false;
        clearInterval(interval);
        interval=null;
    }
    Fast_frwd.hidden=true;
});