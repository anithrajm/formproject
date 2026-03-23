import React, { useEffect, useState } from "react";

export default function Apicall() {

    // const [count, setcount] = useState(0);

    const [products, setproducts] = useState([])

    useEffect(() => {

        handleapi()



    }, []);

    // const handlefunc = () => {
    //     setcount(count + 1)
    // }


    const handleapi = async () => {
        let api = await fetch("https://fakestoreapi.com/products")
        let data = await api.json()

        setproducts(data)

    }

    return (

        <div>
            {/* 
            <h1>Anith-{count}</h1>

            <button onClick={handlefunc}>Add</button> */}


            {products.map((da) => (
                <div>
                    <h1>{da.title}</h1>
                    <h2>{da.price}</h2>
                    <img height={100} width={100} src={da.image}/>
                    <p>{da.description}</p>

                </div>
            ))}
        </div>
    );

}







