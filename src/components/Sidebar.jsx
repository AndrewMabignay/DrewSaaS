import { Link } from "react-router-dom";
import Logo from "../assets/icons/DrewSaaSLogoTwo.png";
import { Building, FilePlus, Layers, Package } from "lucide-react";

export default function Sidebar({ isOpen }) {
    return (
        <>
            <aside className={`
                ${isOpen ? 'w-[285px]' : 'w-0'}
                overflow-hidden
                transition-all    
            `}>
                <nav className="py-3 px-3">
                    <div className="logo-container
                        h-[55px]
                        flex items-center justify-center
                    ">
                        <img src={Logo} alt="Logo" className="
                            w-[156px]
                            p-3
                        "/>
                    </div>
                    <ul className="
                        py-5 text-[15px] text-gray-800
                        flex flex-col gap-2
                    ">
                        <li>
                            <Link className="
                                px-3 py-1
                                rounded-md cursor-pointer
                                flex items-center gap-2
                                hover:bg-gray-300
                            ">
                                <Building className="w-[17px]"/>
                                Tenants
                            </Link>
                        </li>
                        <li className="
                            flex flex-col
                        ">
                            <button className="
                                px-3 py-1
                                rounded-md cursor-pointer
                                flex items-center gap-2
                                hover:bg-gray-300
                            ">
                                <Layers className="w-[17px]"/>
                                Plans
                            </button>
                            <div className="
                                my-2
                                flex justify-start
                            ">
                                <div className="
                                    w-px 
                                    ml-5
                                    mr-2 
                                    bg-gray-300
                                "></div>

                                <div className="w-full flex flex-col gap-2">
                                    <Link className="
                                        w-full
                                        px-3 py-1
                                        rounded-md cursor-pointer
                                        flex items-center gap-2
                                        hover:bg-gray-300
                                    ">
                                        <Package className="w-[17px]"/>
                                        Plan
                                    </Link>
                                    <Link className="
                                        w-full
                                        px-3 py-1
                                        rounded-md cursor-pointer
                                        flex items-center gap-2
                                        hover:bg-gray-300
                                    ">
                                        <FilePlus className="w-[17px]"/>
                                        Plan Request
                                    </Link>
                                </div>
                            </div>
                        </li>
                    </ul>
                </nav>
            </aside>
        </>
    );
}