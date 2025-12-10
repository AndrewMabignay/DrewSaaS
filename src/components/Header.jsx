import { LogOut, Menu, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function Header({ toggleSidebar }) {
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef(null);

    // CLOSE WHEN CLICKING OUTSIDE
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <>
            <header className="
                bg-gray-50
                h-[55px] w-full
                px-[25px]
                border-b border-b-gray-300
                rounded-md shadow
                flex justify-between items-center
            ">
                <Menu className="w-6 h-6" onClick={toggleSidebar}/>

                <div className="user-button-container relative" ref={dropdownRef}>
                    <button className="
                        text-[15px]
                        cursor-pointer
                    " onClick={() => setOpen(!open)}>
                        <div className="
                            px-3 py-1
                            rounded-md 
                            flex justify-center items-center gap-2
                            hover:bg-gray-100
                        ">
                            Super Admin 
                            <span className="
                                bg-gray-300
                                py-1 px-2
                                font-semibold
                                rounded-md
                                flex justify-center items-center
                            ">
                                SA
                            </span>
                        </div>
                        {
                            open && (
                                <div className="
                                    absolute
                                    top-10
                                    right-0
                                    w-[250px]
                                    border border-gray-300
                                    rounded-md shadow
                                    bg-gray-50
                                    flex flex-col
                                ">
                                    <div className="
                                        px-3 py-2
                                        text-start
                                        leading-5
                                    ">
                                        <p className="font-semibold text-[14px] text-gray-700">Super Admin</p>
                                        <p className="text-gray-400 text-[12px]">superadmin@gmail.com</p>
                                    </div>
                                    <button className="
                                        h-[45px]
                                        px-3 
                                        text-[14px] text-gray-700
                                        border-t border-t-gray-300
                                        flex justify-start items-center gap-2
                                    ">
                                        <User className="w-5 h-5 bg-none"/>
                                        Profile
                                    </button>   
                                    <button className="
                                        h-[45px]
                                        px-3 
                                        text-[14px] text-gray-700
                                        border-t border-t-gray-300
                                        flex justify-start items-center gap-2
                                    ">
                                        <LogOut className="w-5 h-5 bg-none"/>
                                        Logout
                                    </button>
                                </div>
                            )
                        }
                    </button>
                </div>
            </header>
        </>
    );
}