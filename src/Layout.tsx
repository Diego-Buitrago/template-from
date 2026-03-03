import { FC, useContext, useMemo, useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
// UI
import { Sidebar } from 'primereact/sidebar';
import { Menu } from 'primereact/menu';     
import { Button } from 'primereact/button';
import { ScrollPanel } from 'primereact/scrollpanel';
        
// ICONS
import { FaUser, FaUsers, FaTimes, FaBookmark, FaFunnelDollar  } from "react-icons/fa";
import { FaHandHoldingDollar, FaMagnifyingGlassDollar } from 'react-icons/fa6';
import { GiMeal, GiToolbox } from 'react-icons/gi';
import { AiFillProduct } from 'react-icons/ai';
import { PiMetronomeFill } from 'react-icons/pi';
import { BiSolidBadgeDollar } from 'react-icons/bi';
// COMPONENTS
import { NavBar } from './components/NavBar';
import { AuthContext } from './context';

type MenuItem = {
    label: string;
    icon?: React.ReactNode;
    command?: () => void;
    classNames?: string;
    items?: MenuItem[];
    visible?: boolean
};


const getMenu = (navigate: (path: string) => void, profile: number | null): MenuItem[] => {
    return [
        { 
            label: 'Home', 
            items: [
                {
                    id: "",
                    label: 'Ventas',
                    icon: <FaHandHoldingDollar className='ml-3 mr-2' />,
                    command: () => navigate('/auth/sales'),
                    classNames: "bg-blue-500 text-white",
                },           
            ].filter(Boolean)
        },
        { 
            label: 'Administración', 
            items: [
                {
                    label: 'Usuarios',
                    icon: <FaUser className='ml-3 mr-2' />,
                    command: () => navigate('/auth/users'),
                    visible: profile === 1,
                },
            ]
        }
    ]
}

const Layout: FC = () => {
    const { profile } = useContext(AuthContext);
    const [visible, setVisible] = useState(false);

    const navigate = useNavigate();
    const items = useMemo(() => getMenu(navigate, profile || null), [navigate]);

    const onCollapsed = () => {
        setVisible(prev => !prev);
    }

    return (
        <div className="layout">
            {/* Sidebar */}
            <NavBar onCollapsed={onCollapsed} />
            <Sidebar 
                visible={visible} 
                onHide={() => setVisible(false)} 
                style={{ width: '15rem' }} 
                dismissable={false}  // Evita que se cierre al hacer clic fuera
                modal={false}        // Elimina el fondo oscuro
                closeOnEscape={false} // Opcional: evita cerrar con ESC
                content={({ hide }) => (   
                    <div>                       
                        <div className='flex justify-content-center align-items-center py-2 px-3'>
                            <img className='rounded-md' src="/src/assets/logo.jpeg" alt="Image" width="30" />
                            <p className='font-sans text-xl font-semibold text-teal-500 ml-2 mr-3'>El Gran Cacao</p>
                            <Button 
                                onClick={(e) => hide(e)} 
                                icon={<FaTimes />} 
                                rounded 
                                outlined 
                                severity="secondary"
                                className="ml-1"
                            />
                        </div>
                        <div className="card flex justify-content-center">
                            <ScrollPanel style={{ width: '100%', height: window.innerHeight * 0.88 }}>
                            {/* <PanelMenu model={items} className="w-full md:w-20rem" /> */}
                            <Menu className='min-w-56 mx-2' model={items} />
                            </ScrollPanel>
                        </div>
                    </div>               
                )}
            />

            {/* Contenido de la página */}
            <div className='mt-2' style={{ marginLeft: visible ? '16.5rem' : '1.5rem' }}>
                <Outlet />
            </div>
        </div>
    );
};

export default Layout;
