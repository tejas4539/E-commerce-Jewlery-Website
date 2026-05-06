import {Avatar} from "@mui/material";
import {Outlet, useLocation, useNavigate} from "react-router-dom";
import PermIdentityIcon from '@mui/icons-material/PermIdentity';
import LocationPinIcon from '@mui/icons-material/LocationPin';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';

export function Profile() {
    const navigate = useNavigate();
    const location = useLocation();
    console.log(location.pathname);
    const options = [
        {
            label: "Order History",
            path: "/profile",
            icon:<LocalShippingIcon/>
        },
        {
            label: "Profile Details",
            path: "/profile/profileDetails",
            icon:<PermIdentityIcon/>
        },
        {
            label: "Address Book",
            path: "/profile/addressBook",
            icon:<LocationPinIcon/>
        }

    ]
    const settings = ["WishList", "Settings", "Logout"]
    return <div className="p-6 mt-3 mx-6">
        <h3 className="text-4xl font-semibold font-serif">My Account</h3>

        <div className="grid grid-cols-12 mt-8 gap-7">
            <div className="col-span-3 border border-gray-200 p-3">

                <div className="flex justify-center gap-8 items-center">
                    <Avatar sx={{height: 80, width: 80, color: "white", backgroundColor: "gray"}}/>
                    <div>
                        <h3 className="text-xl font-semibold font-serif">Tejas Patil</h3>
                        <p>tejas@gmail.com</p>
                    </div>

                </div>
                <hr className="border mt-8 border-gray-200"/>

                <div className="mt-5 flex flex-col  gap-7 items-center ">
                    {
                        options.map((item, index) => {
                            return <div key={index} className="w-[90%] ">
                                <button className={`p-3 w-full cursor-pointer ${location.pathname===item.path ? " bg-[var(--color-gold)] text-white ":"hover:bg-(--color-beige-light)"} `}
                                        onClick={() => navigate(item.path)}><span className="mx-3">{item.icon}</span>{item.label}</button>
                            </div>
                        })
                    }
                </div>
                <hr className="border mt-8 border-gray-200"/>
                <div className="mt-5 flex flex-col  gap-7 items-center ">
                    {
                        settings.map((item, index) => {
                            return <div key={index} className="w-[90%] ">
                                <button
                                    className={`p-3 w-full cursor-pointer hover:bg-[var(--color-beige-light)] ${item == "Logout" ? "text-red-400 hover:bg-red-50" : ""}`}>{item}</button>
                            </div>
                        })
                    }
                </div>
            </div>

            <div className="col-span-9 p-2 ">
                <Outlet/>
            </div>

        </div>
    </div>
}