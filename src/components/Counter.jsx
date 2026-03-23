import React, { useState } from "react";


function Counter() {

    const [count, setcount] = useState(0)

    const handleadd = () => {
        setcount(count + 1);
    }




    return (
        <div>
            <h1>Counter-{count}</h1>

            <button onClick={handleadd}>Add</button>
        </div>
    )
}

export default Counter