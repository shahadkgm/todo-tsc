import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'


 
import TodoList from './todolist'
import Dapp from './HOC'



createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Dapp/>
    
    <TodoList/>
  </StrictMode>,
)
