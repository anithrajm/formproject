import React, { useEffect, useState } from "react";

import axios from "axios";

export default function CrudOperation () {


    const[datas,setdatas]=useState([])

    const[item,setitem]=useState("")



    useEffect(()=>{
        handleget()
    },[])



    const handleget=async ()=>{

        let res=await axios.get("http://localhost:3000/todoList")
        setdatas(res.data)
    
    }

    const handledelete=async (id)=>{

        let del=await axios.delete("http://localhost:3000/todoList/" + id)

        handleget()
    }


    const handleitem=(e)=>{

        setitem(e.target.value)

    }

    const handleadd =async ()=>{

        let body={

            task:item
        }

        let dataadd=await axios.post("http://localhost:3000/todoList",body)
        handleget()

    }

    const handleedit=async(data)=>{
        let updateddata=prompt("Enter correct data",data.task)

        let body={

            id:data.id,
            task:updateddata
        }

        let edit=await axios.put("http://localhost:3000/todoList/" + data.id,body)



        handleget()
    }



    return(
        <div>
            <input placeholder="Enter List"  onChange={handleitem}/>

                   <button onClick={handleadd} >Submit</button>


                   {
                    datas.map((da,i)=>(

                        <div>


                            <h1>{i+1}.{da.task}</h1>

                            <button onClick={()=>handleedit(da)} >Edit</button>

                            <button onClick={()=>handledelete(da.id)}>Delete</button>


                        </div>

                    ))

                   }


        </div>
    )
}