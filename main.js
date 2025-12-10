import { question } from "readline-sync";
import { player } from "./board.js";

let player_1 = "x"
let player_2 = "o"
let input_player = question("Enter which player starts X or O: ")
if (input_player === "o") {
    player_1 = "o"
    player_2 = "x"
}
while (true) {
    const player1 = player(player_1)
    if (player1 === "winner") {
        console.log("Player ", player_1, " won")
        break
    }
    else if (player1 === "draw") {
        console.log("draw")
        break
    }  
    const player2 = player(player_2)
    if (player2 === "Winner") {
        console.log("Player ", player_2, " won")
        break
    }
    else if (player2 === "draw") {
        console.log("draw")
        break
    }
}