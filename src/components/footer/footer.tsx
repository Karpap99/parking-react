import EdniproLogo from "../../assets/images/eDniproLogo.png";
import "./footer.css"

export const Footer = () => {
    return(
        <div className="footer-body">
            <div className="footer-inner-body">
                <img src={EdniproLogo} alt="EdniproLogo" className="footer-logo"></img>
                <div className="footer-header">Контакти</div>
                <div className="footer-grid">
                    <div className="footer-left">
                        <div className="footer-contacts-header text-margin">Оператор паркування</div>
                        <div className="text-margin">Понеділок - неділя: 08:00 - 19:00</div>
                        <div className="text-margin">+38 098 058 31 59</div>
                        <div className="links text-margin">info@psg.ua <br/>https://psg.ua</div>
                    </div>
                    <div className="footer-right">
                        <div className="footer-contacts-header">Інспекція з паркування</div>
                        <div className="text-margin callendar">Понеділок - четвер: 08:00 - 17:00<br/>П'ятниця: 08:00 - 15:45</div>
                        <div className="text-margin">+38 068 578 04 37</div>
                        <div className="links text-margin">dpparkcontrol@gmail.com<br/>https://ipkp.dniprorada.gov.ua</div>
                    </div>
                </div>
            </div>      
        </div>
    )
}

