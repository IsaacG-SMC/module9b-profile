import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

/* Index.css is helping make my component look nice, like how
* it already had text-align for it all, but I moved that over
* my UserProfile.jsx file. However, there's still a lot of
* stuff in there that's making my code look pretty without my
* input, and I'm not quite sure how
*/
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
