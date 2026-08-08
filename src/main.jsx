import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import  {DayProvider} from './Day.context.jsx'

createRoot(document.getElementById('root')).render(
     <BrowserRouter>
  <DayProvider>
    <App />
  </DayProvider>
    </BrowserRouter>
   

)
