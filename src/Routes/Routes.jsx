import React from 'react';
import { createBrowserRouter } from "react-router";
import MainLayout from '../Layouts/MainLayout';
import Navbar from '../Components/Navbar';
import Home from '../Pages/Home';
import Apps from '../Pages/Apps';
import Installation from '../Pages/Installation';
import Errorpage from '../Pages/Errorpage';
import Appdetails from '../Pages/Appdetails';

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
                loader: () => fetch('../Appdata.json'),

                Component: Appdetails
            }
        ],

    },
    {
        path: "*",
        element: <Errorpage></Errorpage>
    },
])

export default Routes;