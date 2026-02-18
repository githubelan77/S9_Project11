import React, { useState } from 'react'

const Registration = () => {

    const btnSubmitClick = () => {
        alert("Hiiii Iam button SUBMIT");
    }
    const btnResetClick = () => {
        alert("Hiiii Iam button Reset");
        
    }

    const validateUsername = () => {
        if (usename.length >= 8)
            setStatus(false);
        else
            setStatus(true);
        // setStatus(usename.length >= 8?false:true)
    }

    const [status, setStatus] = useState(true);
    const [usename, setUSername] = useState("")

    return (
        <div>

            <table border="2">
                <tr>
                    <td> <h5> Registration</h5></td>
                </tr>

                <tr>
                    <td>
                        <input type="text" width="150px" placeholder='Enter the username'
                            onChange={(e) => {
                                const val=e.target.value
                                setUSername(val);
                                validateUsername();
                            }}
                            value={usename}
                        />
                    </td>
                </tr>
                <tr>
                    <td>
                        <input type="password" width="150px" placeholder='Enter the password' />
                    </td>
                </tr>
                <tr>
                    <td>
                        <input type="password" width="150px" placeholder='Retype password' />
                    </td>
                </tr>
                <tr>
                    <td>
                        <input type="text" width="150px" placeholder='Enter the email id' />
                    </td>
                </tr>
                <tr>
                    <td>
                        <button disabled={status} onClick={btnSubmitClick}>Submit</button> &nbsp;
                        <button onClick={btnResetClick}>Reset</button>
                    </td>
                </tr>
                <tr>
                    <td>
                        <h5> {usename} </h5>
                    </td>
                </tr>
            </table>
        </div>
    )
}

export default Registration
