import { useState } from "react";

function StatePrac(){

    const {count, setCount} = useState(0);

    return(
        <button onClick={() => setCount(count + 1)}>

            Clicked {count} times

        </button>
    );

}

export default StatePrac();