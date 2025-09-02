
import './App.css';
import { AppInstall } from './components/app-install/app-install';
import {Footer} from './components/footer/footer';
import { Functions } from './components/functions/functions';
import { Header } from './components/header/header';
import {ParkingGuide} from './components/howToPay/ParkingGuide';
import { MapZones } from './components/mapzones/mapzones';
import { ZonesPricing } from './components/zonesPricing/zonesPricing';

function App() {
  return (
    <div className="App">
      <Header/>
      <Functions/>
      <ZonesPricing/>
      <MapZones/>
      <ParkingGuide/>
      <AppInstall/>
      <Footer/>
    </div>
  );
}

export default App;
