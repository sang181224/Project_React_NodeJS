import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

function FullWidthLayout() {
    return (
        <>
            <Header />
            <section>
                <div className='container'>
                    <div className='row'>
                        <div className='col-sm-12'>
                            <Outlet />
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
}

export default FullWidthLayout;