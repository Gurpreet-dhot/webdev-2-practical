import React from "react";

function child(props){

    return(
        <div>
            <h1> child components</h1>

            <p> name:{props.name}</p>
            <p> age:{props.age}</p>

        </div>
    )

}
export default child