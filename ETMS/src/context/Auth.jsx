import { createContext, useEffect, useState } from "react"
import { setLocalStorage, getLocalStorage } from "../utils/Localstorage";

export const authContextData = createContext()

const Auth = (props) => {
    const [userData, setuserData] = useState(null);
    useEffect(() => {
        const { employees, admin } = getLocalStorage();
        setuserData({ employees, admin })
    }, [])
    return (
        <div>
            <authContextData.Provider value={userData}>
                {props.children}
            </authContextData.Provider>
        </div>
    )
}

export default Auth