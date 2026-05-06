export function ProfileDetails() {
    return (
        <div className="p-2">
             <div className="flex justify-between items-center">
                 <h4 className="text-4xl font-serif ">Profile Details</h4>
                 <button className="p-3  text-xl text-amber-400 border border-amber-400 hover:bg-amber-500 hover:text-white">Edit Profile</button>
             </div>
            <div className="px-8 py-5 border mt-6  border-gray-200">
                <div className="flex justify-between  w-180 items-center">
                    <div>
                        <p className="text-gray-500 text-lg">First Name</p>
                        <p className="mt-3 text-xl">Tejas</p>
                    </div>
                    <div>
                        <p className="text-gray-500 text-lg">Last Name</p>
                        <p className="mt-3 text-lg">Patil</p>
                    </div>
                </div>
                <div className="mt-4">
                    <p className="text-gray-500 text-lg">Email Address </p>
                    <p className="mt-3 text-lg">tejas@gmail.com</p>
                </div> <div className="mt-4">
                    <p className="text-gray-500 text-lg">Phone Number </p>
                    <p className="mt-3 text-lg">+91 152535250</p>
                </div> <div className="mt-4">
                    <p className="text-gray-500 text-lg">Member Since </p>
                    <p className="mt-3 text-lg">january 2025</p>
                </div>
            </div>
        </div>
    )
}