


document.querySelector('.js-rock-btn')
.addEventListener('click',() =>{playGame('✊');});

document.querySelector('.js-paper-btn')
.addEventListener('click',() =>{playGame('✋');});

document.querySelector('.js-scissors-btn')
.addEventListener('click',() =>{playGame('✌');});

document.querySelector('.js-reset-btn')
.addEventListener('click',()=>{
    sendConfMessage();
});

document.querySelector('.js-auto-btn')
.addEventListener('click', () => {
  autoPlay();
});


document.body.addEventListener('keydown', (event) =>{
  console.log(event.key);
  if(event.key === 'r'){
    playGame('✊');
  }else if (event.key === 'p'){
    playGame('✋');
  }else if (event.key === 's'){
    playGame('✌');
  }else if (event.key === 'c'){
    sendConfMessage();
  }else if (event.key === 'a'){
    autoPlay();
  }
});

let resultCount = JSON.parse(localStorage.getItem('score')) || {
    wins : 0,
    loss : 0,
    tie : 0
} ;
    function makeComputerMove (){

      let randomNumber = Math.random();

      if(randomNumber>=0 && randomNumber <= 1/3){
        computerMove = '✊';
      }else if ( randomNumber >=1/3 && randomNumber <=2/3){
        computerMove = '✋';
      }else if (randomNumber >= 2/3 && randomNumber <=1){
        computerMove = '✌';
      }

      return computerMove;
    }

    function playGame(playerMove){
      const computerMove = makeComputerMove();

      let result='';

      if(playerMove==='✊'){
          if(computerMove==='✊'){
            result='Tie😊'
          }else if (computerMove === '✋'){
            result= 'Lose😒';
          }else if( computerMove === '✌'){
            result='Win👌';
          }
      }else if(playerMove==='✋'){

          if(computerMove==='✊'){
            result='Win👌'
          }else if (computerMove === '✋'){
            result= 'Tie😊';
          }else if( computerMove === '✌'){
            result='Lose😒';
          } 
      }else if (playerMove==='✌'){

          if(computerMove==='✊'){
            result='Lose😒'
          }else if (computerMove === '✋'){
            result= 'Win👌';
          }else if( computerMove === '✌'){
            result='Tie😊';
          } 
      }
      
      if(result==='Win👌'){
        resultCount.wins ++;
      }else if (result==='Lose😒'){
        resultCount.loss ++;
      }else if (result==='Tie😊'){
        resultCount.tie ++;
      }

      localStorage.setItem('score',JSON.stringify(resultCount));


      if(!playerMove){
        document.querySelector('.js-scores').innerHTML = `Wins:${resultCount.wins} , Lose:${resultCount.loss} , Tie:${resultCount.tie}`;
      }else{
        document.querySelector('.js-result').innerHTML = result;
        document.querySelector('.js-yourmove').innerHTML = playerMove;
        document.querySelector('.js-computermove').innerHTML = computerMove ;
        document.querySelector('.js-scores').innerHTML = `Wins:${resultCount.wins} , Lose:${resultCount.loss} , Tie:${resultCount.tie}`;  
      }   
    }

    let isAutoPlaying = false;
    let intervalId ;
  
    function autoPlay (){
    
      if(!isAutoPlaying){
      intervalId = setInterval(() => {
      let playerMove = makeComputerMove();
      playGame(playerMove);
      },1000);
      isAutoPlaying = true;
      document.querySelector('.js-auto-btn').innerHTML = 'Stop Playing';
      }else{
        clearInterval(intervalId);
        isAutoPlaying = false;
        document.querySelector('.js-auto-btn').innerHTML = 'Auto Play';
      }      
    }

    function sendConfMessage (){
      const divElelm = document.querySelector('.js-conf-msg');
      divElelm.innerHTML= `Are you sure you want to reset the Score?
      <button onclick="yesOrNo('yes');">Yes</button>
      <button onclick="yesOrNo('no');">No</button>`;
    }

    function yesOrNo (choice){
        if(choice === 'yes'){
          resultCount.wins=0;
          resultCount.loss=0;
          resultCount.tie=0;
          playGame();
        }

        document.querySelector('.js-conf-msg').innerHTML = '';
      }
  