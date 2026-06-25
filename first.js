let p1="scissor";
let p2="rock";
if (p1==p2){
    console.log("Draw");
}
else if((p1=='paper'&& p2=='rock')||
    (p1=='scissor'&& p2=='paper')||
    (p1=='rock'&& p2=='scissor')
){
    console.log("winner is ",p1)
}else{
    console.log("Winner is ",p2)
}