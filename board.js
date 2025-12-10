
import { question } from "readline-sync";

let board = [
    ["-", "-", "-"],
    ["-", "-", "-"],
    ["-", "-", "-"]]
    ;


export function printBoard() {
    board.forEach(row => {
        console.log(row.join("   "))
    })
}

export function BoardFilling(row, column, filling) {
    for (let r = 0; r < board.length; r++) {
        for (let c = 0; c < board[r].length; c++) {
            if (r === (row - 1) && c === (column - 1)) {
                if (board[r][c] === "-") {
                    board[r][c] = filling
                    return true
                }
                else {
                    console.log("The location is full.")
                    return false
                }
            }
        }
    }
}

export function inputLocation() {
    while (true) {
        const input_row = Number(question("Select row position, number from 1-3 "))
        if (input_row < 1 || input_row > 3) {
            console.log("You went out of range")
            continue
        }
        while (true) {
            const input_column = Number(question("Select column position from left to right, number from 1-3 "))
            if (input_column < 1 || input_column > 3) {
                console.log("You went out of range")
                continue
            }
            return { row: input_row, column: input_column }
        }
    }

}

export function player(p) {
    console.log("Player", p, "game")
    while (true) {
        const location = inputLocation()
        const board_filling = BoardFilling(location.row, location.column, p)
        if (board_filling === false) {
            continue
        }
        printBoard()
        const checkifwinner = CheckIfWinner(p)
        if (checkifwinner === true) {
            return "winner"
        }
        const checkdraw = CheckDraw()
        if (checkdraw === true) {
            return "draw"


        }
        return false
    }
}

export function CheckIfWinner(p) {
    for (let r = 0; r < 3; r++) {
        if (board[r][0] == p && board[r][1] == p && board[r][2] == p) {
            return true
        }
        else if (board[0][r] == p && board[1][r] == p && board[2][r] == p) {
            return true
        }
        else if (board[0][0] == p && board[1][1] == p && board[2][2] == p) {
            return true
        }
        else if (board[0][2] == p && board[1][1] == p && board[2][0] == p) {
            return true
        }
    }
}

export function CheckDraw() {
    for (let r = 0; r < board.length; r++) {
        for (let c = 0; c < board[r].length; c++) {
            if (board[r][c] === "-") {
                return false
            }
        }
    }
    return true
}
