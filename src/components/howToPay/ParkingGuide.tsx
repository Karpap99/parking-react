import "./ParkingGuide.css"
import photo from "../../assets/images/ParkingPay.png"
import { NumberBox } from "../number-box/number-box"
import { useEffect } from "react";
export const ParkingGuide = () => {
  return(
    <div className="parking-guide-outer">
      <div className="parking-guide-header-wrapper">
         <h2 className="parking-guide-header">
          Як Оплачувати<br/> Паркування?
        </h2>
      </div>
     
        <div className="parking-guide">
      <ul className="steps">
        <li>
          <NumberBox num={1}/>
          <h4>Зареєструйтесь або увійдіть <br className="mobileOff"/> до міського додатку єДніпро</h4>    
        </li>
        <div className="underline"></div>
        <li>
          <NumberBox num={2}/>
          <h4>Перейдіть до "Сервіси" <br className="mobileOff"/>виберіть іконку "Паркування"</h4>
        </li>
        <div className="underline"></div>
        <li>
          <NumberBox num={3}/>
          <h4>Натисніть "Припаркуватись" </h4>
        </li>
        <div className="underline"></div>
        <li>
          <NumberBox num={4}/>
          <h4>Оберіть паркомісце за <br className="mobileOff"/> допомогою мапи та геолокації</h4>
        </li>
        <div className="underline"></div>
        <li>
          <NumberBox num={5}/>
          <h4>Сплачуйте погодинно або <br className="mobileOff"/>придбайте абонемент та <br className="mobileOff"/>отримуйте офіційну квитанцію</h4>
        </li>
      </ul>
      <div className="image-wrapper">
        <img className="parking-photo" src={photo} alt=""></img>
      </div>
    </div>
    </div>
    
  )
}