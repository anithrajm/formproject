import axios from "axios";
import React, { useEffect, useState } from "react";

export default function CrudNew() {

    const [item, setitem] = useState("")

    const [datas, setdatas] = useState([])

    useEffect(() => {

        handleget()

    }, [])


    const handleitem = (e) => {

        setitem(e.target.value)


    }


    const handleadd = async () => {

        let body = {

            task: item
        }

        let dataadd = await axios.post("http://localhost:3000/todoList", body)

        handleget()


    }



    const handleget = async () => {

        let res = await axios.get("http://localhost:3000/todoList")

        setdatas(res.data)

    }


    const handlechange=async (data)=>{


        let updatedata=prompt("Enter Correct list",data.task)

        let body={
            id:data.id,
            task:updatedata
        }

        let edit = await axios.put("http://localhost:3000/todoList" ,data.id,)

        handleget()



    }



    return (
        <div>

            <input placeholder="Enter Grosary list" onChange={handleitem} />

            <button onClick={handleadd}>Submit</button>


            {
                datas.map((da, i) => (

                    <div>

                        <h1>{i + 1}.{da.task}</h1>

                        <button onClick={()=>handlechange(da)}>Edit</button>

                         <button>Delete</button>



                    </div>
                ))
            }





        </div>
    )
}