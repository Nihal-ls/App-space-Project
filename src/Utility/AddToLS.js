import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const getStoredApp = () => {
    const storedAppSTR = localStorage.getItem("InstalledApps")
    if (storedAppSTR) {
        const storedAppData = JSON.parse(storedAppSTR)
        return storedAppData
    }
    else {
        return []
    }
}

const AddToStoredLS = (id) => {
    const storedAppData = getStoredApp();
    if (storedAppData.includes(id)) {
       toast.error('app is already installed')
    }
    else {
        storedAppData.push(id)
        const app = JSON.stringify(storedAppData)
        localStorage.setItem('InstalledApps', app)
        toast.success('App installed succesfully')
    }
}

export { AddToStoredLS ,getStoredApp };