


function Component<P extends object>(Wrapped:React.ComponentType<P>){
    return function Enhanced(props:P){

        console.log(Wrapped.name)
        return <Wrapped {...props}/>

        
    }
}
interface HelloProps{
    name:string
}

function Hello(props:HelloProps){
return (
    <div>
        <p>{props.name}</p>
    </div>
)
}

const NewCom= Component(Hello)

export default function Dapp(){
    return < NewCom  name="shahad"/>
}

