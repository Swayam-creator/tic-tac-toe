export const getWinner=(winner,player)=>{

 if(winner === player. PLAYER_1) {
    return "Player 1 WINS"
 } if(winner ===player.PLAYER_2){
    return "Player 2 WINS";
 }
 if(winner === "Draw"){
    return "DRAW";
 }
return "";
}