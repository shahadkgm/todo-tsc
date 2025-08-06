
import { Component, type ReactNode } from "react";


interface Props{
count:number
}
export default class Compo extends Component<{},Props>{
    constructor(props:Props){
        super(props)
        this.state={
            count:0
        }

    }
    increase=()=>{
     this.setState({count:this.state.count+1})
    }
    dicresing=()=>{
        this.setState({count:this.state.count-1})
    }

    render(): ReactNode {
        return(
            <div>
                <h1> {this.state.count}</h1>
                <button onClick={this.increase}> compo click</button>
                <button onClick={this.dicresing} disabled={this.state.count<=0}> compo minus</button>
            </div>
        )
    }

}