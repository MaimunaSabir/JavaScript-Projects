let board=document.querySelector(".board");
let scoreHTML=document.querySelector("#score");
let HS=document.querySelector("#high-Score");
let time=document.querySelector("#time");
let SBtn=document.querySelector(".start");
let RBtn=document.querySelector(".restart");
let moral=document.querySelector(".moral");
let st=document.querySelector(".starting");
let rest=document.querySelector(".restarting");





const blockHeight=30;
const blockWidth=30;
let score=0;
let high_score =Number(localStorage.getItem("high-score")) || 0;
if(HS){
    HS.textContent=high_score;
}
let rows,cols;
let food;
let intervalId;
let timeIntervalId;
let blocks=[];
let snake=[
    {x:2,y:3},
    {x:2,y:4},
    {x:2,y:5}
];


let direction="down";

// Create board
function createBoard(){

    board.innerHTML="";
    
 rows=Math.floor(board.clientHeight/blockHeight);
 cols=Math.floor(board.clientWidth/blockWidth);

    board.style.gridTemplateColumns=`repeat(${cols},30px)`;
    board.style.gridTemplateRows=`repeat(${rows},30px)`;

    food={x:Math.floor(Math.random()*rows) , y:Math.floor(Math.random()*cols)};


for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {

        const block=document.createElement("div");
        block.classList.add("block");
        // block.innerText=`${i}-${j}`;
        board.appendChild(block);
        blocks[`${i}-${j}`]=block;

    }    
}
}

createBoard();

addEventListener("resize",createBoard);



// EVent HAndler

    function eventHandler(e){
        e.preventDefault();
        if(e.key==="ArrowDown" && direction!="up"){
            direction="down";
        }
        else if(e.key==="ArrowUp" && direction!="down"){
            direction="up";
        }
        else if(e.key==="ArrowLeft" && direction!="right"){
            direction="left";
        }
        else if(e.key==="ArrowRight" && direction!="left"){
            direction="right";
        }
    }
      
     document.addEventListener("keydown",eventHandler);


//  Draw Sanke
     function drawSnake(){
            
     snake.forEach(element => {
            blocks[`${element.x}-${element.y}`].classList.add("snake"); 
         });

         }

    


 // TIME
         let m=0;
        let s=0;
     

         function updateTime(){
        
        if(s>59){
            s=0;
            m+=1;
        }
        else{
            s+=1;
        }
        time.textContent=`${m}:${s}`;
     }
         






    

// restart 
    function restartGame(){

    // stop everything first
    clearInterval(intervalId);
    clearInterval(timeIntervalId);

    // reset values
    snake = [
        {x:2,y:3},
        {x:2,y:4},
        {x:2,y:5}
    ];

    direction = "down";
    score = 0;
    scoreHTML.textContent = 0;

    m = 0;
    s = 0;
    time.textContent = "0:0";

    rest.style.display = "none";
    moral.style.display = "none";

    

    // restart loops
    intervalId = setInterval(render, 200);

    timeIntervalId = setInterval(updateTime, 1000);
}

     RBtn.addEventListener("click",restartGame);



function render(){
   
    
    //     Remove old snake
    snake.forEach(element => {
        blocks[`${element.x}-${element.y}`].classList.remove("snake");
    }); 

       
      


    // Move the snake
    let head=null;


    if(direction==="down"){
        head={x: snake[0].x+1,  y: snake[0].y};
    }
    else if(direction==="up"){
        head={x: snake[0].x-1,  y: snake[0].y};
    }
    else if(direction==="right"){
        head={x: snake[0].x,  y: snake[0].y+1};
    }
    else if(direction==="left"){
        head={x: snake[0].x,  y: snake[0].y-1};
    }
 


    // game over
   if(head.x <0 || head.y <0 || head.x >= rows || head.y >= cols){

    clearInterval(intervalId);
    clearInterval(timeIntervalId);

    rest.style.display = "block";
    moral.style.display = "flex";
    moral.style.backdropFilter = "blur(4px)";

    return;
}

     
     snake.unshift(head);





    
    // food
    blocks[`${food.x}-${food.y}`].classList.add("food");
     if(food.x===head.x &&food.y ===head.y){
           
               blocks[`${food.x}-${food.y}`].classList.remove("food");
           
            food={x:Math.floor(Math.random()*rows) , y:Math.floor(Math.random()*cols)};

            score+=10;
            scoreHTML.innerHTML=score;

        
    // high Score

    if(high_score < score){
            high_score=score
        localStorage.setItem("high-score",high_score);

    if(HS){
        HS.textContent = high_score;
    }

    console.log("Updated High Score:", high_score);
}


    

     }
     else{
     snake.pop();
     }
   

     
    
    // Draw new snake
        drawSnake();



  
 


}

//    Btn.addEventListener("click",()=>{
//          intervalId=setInterval(() => {
//           render();
//        }, 200);
//        moral.style.display="block";
//        st.style.display="none";
//        moral.style.backdropFilter="blur(0)";
//    })




SBtn.addEventListener("click", () => {

    clearInterval(intervalId);
    clearInterval(timeIntervalId);

    intervalId = setInterval(render, 200);
    timeIntervalId = setInterval(updateTime, 1000);

    moral.style.display = "none";
    st.style.display = "none";
});