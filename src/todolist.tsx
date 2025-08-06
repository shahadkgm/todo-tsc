

import { useEffect, useState } from 'react'
import './todo.css'




type TodoItem={
    id:number,
    text:string,
    complete:boolean
}
export default function TodoList(){

const [list,setlist]=useState<TodoItem[]>([])//list chayyan
const [text,settodotext]=useState('')
const [editid,seteditid]=useState<number|null>(null)
const[edittext,setedittext]=useState("")

useEffect(()=>{
    const stored=localStorage.getItem("todo")
    if(stored){
        setlist(JSON.parse(stored))
    }
},[])

const handletest=(event:React.ChangeEvent<HTMLInputElement>)=>{
    settodotext(event.target.value)
}
const handleedit=(event:React.ChangeEvent<HTMLInputElement>)=>{
    setedittext(event.target.value)
}
 
const add=()=>{
  if(text.trim()==="")return        
 const newtest:TodoItem={
     id:Date.now(),
     text:text,
     complete:false
    }
   
        const newList=[...list,newtest]
        setlist(newList)
        localStorage.setItem("todo",JSON.stringify(newList))
        settodotext("")
        console.log(list)
    }
    const EditButton=(item:TodoItem)=>{
        console.log("item",item)
        seteditid(item.id)
        setedittext(item.text)   
    }
    const SaveEdit=(id:number)=>{
        const updatedList=list.map(item=>item.id===id?{...item,"text":edittext}:item)
        console.log("editedtext",edittext)
        setlist(updatedList)
        seteditid(null)
        setedittext("")

    }


    const CompleteToggle=(id:number)=>{
        const updated=list.map(item=>{
            return item.id===id?{...item,complete:!item.complete}:item
        })
        setlist(updated)
    }
    const DeleteButton=(id:number)=>{
        const filterd=list.filter((item)=>item.id!==id)
        setlist(filterd)
        localStorage.setItem("todo",JSON.stringify(filterd))
    }



    return (
        <div className='container'>
            <div className='DIV' >               
             <h1 className='header'>TODOLIST</h1>
            <input id='form' className='input-text' type="text" placeholder="input your task" value={text} onChange={handletest} />
            <button onClick={add} className='add'>add</button>
            </div>
            <div>
                
                <ul  className='u1' >

                {list.filter((item)=>item!==null).map(item=>
                <li key={item.id} className='l1'>
                         {item.id===editid?(
                            <>
                            <button onClick={()=>SaveEdit(item.id)}> save</button>
                            </>
                         ):(
                            <>
                            
                            <span
  className="list"
  style={{ textDecoration: item.complete ? "line-through" : "none" } }
>
  {item.text}
</span>
                     <button  onClick={()=>CompleteToggle(item.id)} className='complete'>{item.complete?"undo":"complete"}</button>
                    <button onClick={()=>EditButton(item)} className='edit'>edit</button>
                    <button onClick={()=>DeleteButton(item.id)} className='delete'>delete</button>
                            </>
                         )}
                                
    
                </li>
                )}
                </ul>
         </div>     
        </div>
    )

}