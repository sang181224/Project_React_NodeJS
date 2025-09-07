import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';

function MainLayout() {
    return (
        <>
            <Header />
            <section style={{marginBottom: '20px'}}>
                <div className='container'>
                    <div className='row'>
                        <Sidebar />
                        <main className='col-sm-9'>
                            <Outlet />
                        </main>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
}

export default MainLayout;