import React, { useState } from "react";


export default function Form() {


    const [name, setname] = useState("")

    const [age, setage] = useState()

    const [college, setcollege] = useState("")

    const[email,setemail] = useState("")

    const [phone, setphone] = useState()

    const [city, setcity] = useState("")


    const [view, setview] = useState(false)



    const handlename = (e) => {

        console.log(e.target.value)

        setname(e.target.value)
    }

    const handleage = (e) => {

        console.log(e.target.value)

        setage(e.target.value)
    }

    const handlecollege = (e) => {
        console.log(e.target.value)
        setcollege(e.target.value)

    }


    const handleemail=(e)=>{
        console.log(e.target.value)
        setemail(e.target.value)
    }

    const handlephone = (e) => {
        console.log(e.target.value)
        setphone(e.target.value)

    }

    const handlecity = (e) => {
        console.log(e.target.value)
        setcity(e.target.value)

    }

    const handlechange = (e) => {

        setview(true)
    }

    return (
        <div>

            <label>Name:</label>
            <input onChange={handlename} placeholder="Enter your Name" />

            <br></br>
            <br></br>



            <label >Age:</label>
            <input onChange={handleage} placeholder="Enter your Age" />



            <br></br>
            <br></br>

            <lable>College:</lable>
            <input onChange={handlecollege} placeholder="Enter your College name" />

            <br></br>
            <br></br>

            <lable>Email:</lable>
            <input onChange={handleemail} placeholder="Enter your mail id" />

             <br></br>
            <br></br>

            <lable>Phone no:</lable>
            <input onChange={handlephone} placeholder="Enter phone number" />

            <br></br>
            <br></br>

            <lable>City</lable>
            <input onChange={handlecity} placeholder="Enter your city" />

            <br></br>
            <br></br>

            <button onClick={handlechange}>Submit</button>

            <br></br>
            <br></br>

        


            {view ?
                <div>
                    <h1>Name: {name}</h1>

                    <h1>Age: {age}</h1>

                    <h1>College: {college}</h1>

                    <h1>Email: {email}</h1>

                    <h1>Phone no: {phone}</h1>

                    <h1>City: {city}</h1>

                </div>

                : null}


        </div>
    )


}