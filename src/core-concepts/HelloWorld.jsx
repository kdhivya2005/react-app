//Single line Component
// export default function HelloWorld() {
//     return <h1>This is the React Project</h1>
// }

import UseEffectExample from "../Hooks/UseEffect";
import UseReducerEx from "../Hooks/UseReducreEx";
import StateHook from "../Hooks/UseState";
import Class_Component from "./ClassComponent";
import Embedding, { Embedding2 } from "./embedding";
import EventHandling from "./EventHandling";
import SimpleForm from "./formsubmit";
import FunctionComponent from "./FunctionComponent";
import ListExample from "./ListKeys";
import UseState, { Message } from "./State";

//Multi line Component
function HelloWorld() {
    return (
        <div>
            <h1>This is the React Project</h1>

            <FunctionComponent />
            <Class_Component/>
            <Embedding />
            <Embedding2 />
            <SimpleForm/>
            <EventHandling/>
            <UseState/>
            <Message/>
            <ListExample/>
            <UseReducerEx/>
            <StateHook/>
            <UseEffectExample/>
        </div>
    );
}
export default HelloWorld;