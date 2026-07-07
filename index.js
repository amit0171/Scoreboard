let timerBoxElement = document.getElementById('timer-box-el');
let timerContainerEl= document.getElementById('timer-container-el');
let homePointEl     = document.getElementById('home-point-el');
let awayPointEl     = document.getElementById('away-point-el');
let winnerElement   = document.getElementById('winner-container');
let partyPopperEl   = document.getElementById('party-popper-el');
let toastBoxEl      = document.getElementById('toast-box-el');
let timer  = 10;
let homePoint = 0;
let awayPoint = 0;
let gameStart = false;


function StartGame()
{
    RestartGame();
    timerBoxElement.textContent = 0+":"+timer;
    gameStart = true;
    let popper = '';
    let countDown = setInterval(() => {
                    timer--;
                    let formatTime = timer >= 10 ? timer : "0"+timer;
                    timerBoxElement.textContent = 0+":"+formatTime;

                    if(timer <= 0)
                    {
                        clearInterval(countDown);
                        timerBoxElement.textContent = "0:00";
                        gameStart = false;
                        let gameResult = '';

                        if(homePoint > awayPoint)
                        {
                            gameResult = "Vipers won!";
                            popper = 'block';
                        }
                        else if(awayPoint === homePoint)
                        {
                            gameResult = "Oops tie!";
                            popper = 'none';
                        }
                        else{
                           gameResult = "Titans won!"; 
                           popper = 'block';
                        }
                         awayPoint = 0;
                         homePoint = 0;
                         timer     = 10;
                         timerContainerEl.style.backgroundImage    = 'url("./assets/winner.gif")';
                         timerContainerEl.style.backgroundSize     = 'cover';
                         timerContainerEl.style.backgroundPosition = "center";
                         timerContainerEl.style.backgroundRepeat   = "no-repeat";
                         winnerElement.textContent = gameResult;
                         winnerElement.style.display = "block";
                         timerBoxElement.style.display = "none";
                         partyPopperEl.style.display    = popper;
                         setTimeout(() => {
                            partyPopperEl.style.display    = "none";
                         },6000);
                    }

                }, 1000);

}

function RestartGame()
{
    timerContainerEl.style.backgroundImage    = 'none';
    winnerElement.textContent   = "";
    winnerElement.style.display = "none";
    timerBoxElement.style.display = "block";
    timer = 10;
    homePoint = 0;
    awayPoint = 0;
    homePointEl.textContent = homePoint;
    awayPointEl.textContent = awayPoint;
    partyPopperEl.style.display    = "none";
}

function addPoints(point, type)
{
    if(gameStart)
    {
        if(type === 1)
        {
            homePoint += point;
            homePointEl.textContent = homePoint;
        }
        else{
            awayPoint += point;
            awayPointEl.textContent = awayPoint;
        }
    }
    else{
        toastBoxEl.classList.remove('hide');
        toastBoxEl.classList.add('show');
        setTimeout(() => {
            toastBoxEl.classList.add('hide');
            toastBoxEl.classList.remove('show');
        }, 2000);
    }
}

function RefreshScoreBoard()
{
    timerContainerEl.style.backgroundImage    = 'none';
    winnerElement.textContent     = '';
    winnerElement.style.display   = "none";
    timerBoxElement.style.display = "block";
    timer = 10;
    timerBoxElement.textContent = "01:00";
    homePoint = 0;
    awayPoint = 0;
    homePointEl.textContent = homePoint;
    awayPointEl.textContent = awayPoint;
    partyPopperEl.style.display    = "none";
}


