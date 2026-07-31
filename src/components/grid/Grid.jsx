import { useState } from "react";
import Card from "../card/Card";
import "./Grid.css";

function Grid({ cardsCount = 9 }){
    const [turn, setTurn] = useState(false); // false -> x, true -> o
    const [board, setBoard] = useState(Array(cardsCount).fill(""));

    function play(index){
        console.log("Move played by ", index);
        
        const newBoard = [...board];
        newBoard[index] = turn ? "O" : "X";
        setBoard(newBoard);

        setTurn(!turn);
    }
    return (
        <>
            <h1 className="turn-highlight">Current Turn: { turn ? 'O' : 'X'} </h1>
            <div className="grid">
            {board.map((value, index)=>{
                return <Card key = {index} player = {value} onPlay = {play}  index = {index}/>
            })}
        </div>
        </>
    );
}

export default Grid;