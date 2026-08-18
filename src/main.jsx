import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Bootstrap must load before our own component styles so that Voyara's
// custom colors/spacing (buttons, cards, forms) always win the cascade.
import 'bootstrap/dist/css/bootstrap.min.css';
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider} from './customeHooks/useContext.jsx';



createRoot(document.getElementById('root')).render(
  <BrowserRouter>
      <App />
    
  </BrowserRouter>
)
