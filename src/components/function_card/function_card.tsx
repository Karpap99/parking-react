import { Props } from "./types"
import "./function_card.css"

export const FunctionCard = (props: Props) => {
    return(
        <div className="function-card">
            <div className="function-card-image-wrapper">
                <img className="function-card-image" src={props.image} alt=""/>
            </div>
    
            <p>{props.name}</p>
        </div>
    )
}