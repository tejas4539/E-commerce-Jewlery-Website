export function OrderHistory(){
    const orders = [
        { id: 'ORD-001', date: 'Dec 1, 2024', status: 'delivered', total: 3200, items: 2 },
        { id: 'ORD-002', date: 'Nov 15, 2024', status: 'delivered', total: 1850, items: 1 },
        { id: 'ORD-003', date: 'Oct 28, 2024', status: 'delivered', total: 4599, items: 3 },
    ];
    return <div className="p-2">
        <div className="flex justify-between">
            <h3 className="text-4xl font-serif ">Order History</h3>
            <button className="p-3  text-xl text-amber-400 border border-amber-400 hover:bg-amber-500 hover:text-white">Continue Shopping</button>
        </div>
        <div className="flex gap-5 flex-col p- mt-3">
            {
                orders.map(order=>{
                    return <div key={order.id} className=" border p-6">
                        <div className="flex justify-between items-center">
                            <div>
                                <h4 className="text-3xl font-serif">{order.id}</h4>
                                <p>{order.date}</p>
                            </div>
                            <div className="bg-green-100 text-green-600 py-1 px-4">{order.status}</div>
                        </div>
                        <div className="flex justify-between items-center mt-4">
                            <div className="flex justify-between items-center gap-2">
                                <p>{order.items} items</p>
                                <p className="text-amber-400">Total :Rs.{order.total}</p>
                            </div>
                            <button className="py-1 px-4  text-xl text-amber-400 border border-amber-400 hover:bg-amber-500 hover:text-white">View Details</button>
                        </div>
                    </div>
                })
            }
        </div>
    </div>
}