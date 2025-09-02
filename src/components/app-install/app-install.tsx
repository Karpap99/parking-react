import AppStore from "../../assets/images/downloadfromAppStore.png"
import PlayStore from "../../assets/images/downloadfromGoogle.png"
import AppPreview from "../../assets/images/AppPreview.png"
import "./app-install.css"

export const AppInstall = () => {
    return(
        <div className="app-install">
                <div className="app-install-context">
                    <h3 className="app-install-header">
                        Завантажуй мобільний <br/> застосунок
                    </h3>
                    <h4 className="app-install-description">
                        Зручна оплата паркування та інші міські сервіси.<br/>
                        Потрібний паркувальний майданчик <br/>
                        визначається автоматично — або ви можете <br/>
                        обрати його самостійно зі списку.<br/>
                        Оплачуйте погодинно або придбайте абонемент.
                    </h4>
                    <div className="app-install-buttons-action">
                        <div className="app-install-buttons">
                        <img src={AppStore} alt="" className="app-install-button"></img>
                        <img src={PlayStore} alt="" className="app-install-button"></img>
                        </div>
                  
                        <div className="app-install-buttons-description">Завантажуй безкоштовно на свій смартфон</div>
                    </div>    
                </div>
                <img src={AppPreview} className="app-install-preview" alt=""></img>
            </div>
    )
}