import "./number-box.css"

export const NumberBox = ({num}: {num: number}) => {
    return(
    <div className="number-box">
        <h3 className="number-number-box">
            {num}
        </h3>
    </div>)
}