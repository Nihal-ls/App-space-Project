import axios from "axios"
import { useEffect, useState } from "react"
import { FaLeaf } from "react-icons/fa"
import { data } from "react-router"

const useApps =() => {
    const [apps,setspps] = useState([])
        const [loading,setloading] = useState([])
        const [error,seterror] = useState(null)

        useEffect(() => {
            setloading(true)
            axios('../Appdata.json')
            .then(data => setspps(data.data))
            .catch(err=> seterror(err))
            .finally(() => setloading(false))
        },[])
    return {apps,loading,error}
}
export default useApps