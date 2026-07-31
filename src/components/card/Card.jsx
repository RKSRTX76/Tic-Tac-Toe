import Icon from "../icon/icon";
import "./Card.css";

function Card({ onPlay, player , index}){

    let name = "";
    if(player === "X"){
        name = "cross";
    }else if(player === "O"){
        name = "circle";
    }
    return (
        <div className="card" onClick={()=>{ player === "" &&  onPlay(index) }} >
            <Icon name={name}/>
        </div>
    );
}

export default Card;