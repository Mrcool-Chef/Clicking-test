const time=document.querySelector('#time')
const btn=document.querySelector('.btnm')
const score=document.querySelector('#rs')
const reset=document.querySelector('#reset')
const cli=document.querySelector('#clicks')

let game=true;
let tp=0;
let clicks=0
let stop=true


reset.addEventListener('click',function(){
    tp=0;
    score.innerHTML=0;
    cli.innerHTML=0;
    clicks=0;
    btn.disabled=false;
    time.innerHTML=10;
    game=true;
    
})

if(game===true){
    btn.addEventListener('click',function(){
        if(stop===true){
            stop=setInterval(function(){
                if(tp>=0){
                    tp++
                    let curT=10-tp;
                    time.innerHTML=curT;
                }
                if(tp===10){
                    tp=10
                    clearInterval(stop)
                    let cps=clicks/10
                    score.innerHTML=`${cps}/cps`;
                    btn.disabled=true;
                    stop=true;
                }
            },1000)
            
        }
        clicks++
        cli.innerHTML=clicks;
        
    })
    
}



