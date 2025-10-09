import React from 'react';
import { createBrowserRouter } from "react-router";
import MainLayout from '../Layouts/MainLayout';
import Navbar from '../Components/Navbar';
import Home from '../Pages/Home';
import Apps from '../Pages/Apps';
import Installation from '../Pages/Installation';
import Errorpage from '../Pages/Errorpage';
import Appdetails from '../Pages/Appdetails';
import AppNotFound from '../Pages/AppNotFound'
const Routes = createBrowserRouter([
    {
        path: '/',
        Component: MainLayout,
        children: [
            {
                index: true,
                loader: () => fetch('../Appdata.json'),
                Component: Home,

            },
            {
                path: '/apps',
                loader: () => fetch('../Appdata.json'),
                Component: Apps
            },
            {
                path: 'Installation',
                Component: Installation
            },
            {
                path: '/app/:id',
                loader: async ({ params }) => {
                    const response = await fetch('../Appdata.json');
                   
                    const appData = await response.json();
                    const appId = params.id;
                    const app = appData.find(a => String(a.id) === appId);
                 
                    return app; 
                },
                Component: Appdetails,
                errorElement: <AppNotFound />

            }
        ],

    },
    {
        path: "*",
        element: <Errorpage></Errorpage>
    },
])

export default Routes;