import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Outlet } from 'react-router';
import { useNavigation } from 'react-router';
import Loading from '../pages/Loading';

const MainLayout = () => {
    const {state}=useNavigation();
    return (
        <div>
            <Header/>
            <main>
                {state == "loading" ? <Loading/> :   <Outlet></Outlet>}
                
              
            </main>

            <Footer/>
        </div>
    );
};

export default MainLayout;