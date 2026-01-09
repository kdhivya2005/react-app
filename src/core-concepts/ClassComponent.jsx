//Javascript class (direct life cycle methods)
import React from "react";
export default class Class_Component extends React.Component {
    render() {
        return(
            <>
            <h1>Hi I'm Class Component extended from React's Component.</h1>

            <p>Imported in app.jsx</p>

            <p>Also import React from react(Class_Component) to access class component.</p>
            </>
        );
    }
}