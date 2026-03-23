import React, { useEffect, useState } from "react";

export default function web(){


const [products,setproducts]=useState([])

useEffect(()=>{
    handeleapi()
},[])


const  handeleapi=async()=>{

        let api=await fetch("https://fakestoreapi.com/products")

        let data=await api.json()

        setproducts(data)

        
}

return (
    <div>

        {products.map((da)=>(
            <div>
                <h1>{da.title}</h1>
                <h2>{da.price}</h2>

                <img height={100} width={100} src={da.image} />
            

                <p>{da.description}</p>

            </div>
        ))}

    </div>
)


}
