import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)



// useState - use to store and manage state of our functional component
  // rerender data without reloading webpage
  // mutable we can update whenever we want
  // similar to state object inside class component

// useEffect -used to perform side effect on our component
  // API calling , triggers , events
  // call after rendering component data
  // [- use to avoid multiple callback on each and every rendering ]
