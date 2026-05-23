import PageHeader from "../components/PageHeader";
import ordersData from "../data/orders.json";
import { useState } from "react";

export default function Orders() {
    const [orders, setOrders] = useState(ordersData);
    const [showForm, setShowForm] = useState(false);

    const [form, setForm] = useState({
        id: "",
        name: "",
        status: "Pending",
        price: "",
        date: ""
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        setOrders([...orders, form]);
        setShowForm(false);
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case "Completed": return "bg-green-100 text-green-700";
            case "Pending": return "bg-yellow-100 text-yellow-700";
            case "Cancelled": return "bg-red-100 text-red-700";
            default: return "";
        }
    };

    return (
        <>
            <PageHeader />

            <div className="p-6 bg-green-50 h-screen flex flex-col">

                {/* HEADER */}
                <div className="flex justify-between mb-4">
                    <h1 className="text-2xl font-semibold text-gray-700">Orders</h1>

                    <button
                        onClick={() => setShowForm(true)}
                        className="bg-green-100 text-green-700 px-5 py-2 rounded-lg
                        cursor-pointer transition-all duration-200
                        hover:bg-green-200 active:scale-95"
                    >
                        Add Orders
                    </button>
                </div>

                {/* TABLE HEADER */}
                <div className="bg-green-600 text-white rounded-xl px-4 py-3 grid grid-cols-5 text-sm font-semibold mb-2">
                    <span>ID</span>
                    <span>Customer</span>
                    <span>Status</span>
                    <span>Price</span>
                    <span>Date</span>
                </div>

                {/* SCROLL AREA */}
                <div className="flex-1 overflow-y-auto space-y-3 pr-2">
                    {orders.map((o, i) => (
                        <div key={i}
                            className="bg-white rounded-xl px-4 py-3 grid grid-cols-5 items-center
                            shadow-sm hover:shadow-md transition cursor-pointer"
                        >
                            <span>{o.id}</span>

                            <div className="flex items-center gap-3">
                                <img src={`https://i.pravatar.cc/40?img=${i+10}`} className="w-9 h-9 rounded-full"/>
                                <span>{o.name}</span>
                            </div>

                            <span>
                                <span className={`inline-flex px-3 py-1 rounded-full text-xs ${getStatusStyle(o.status)}`}>
                                    {o.status}
                                </span>
                            </span>

                            <span>Rp {Number(o.price).toLocaleString()}</span>
                            <span>{o.date}</span>
                        </div>
                    ))}
                </div>

                {/* MODAL */}
                {showForm && (
                    <div
                        className="fixed inset-0 bg-black/40 flex items-center justify-center backdrop-blur-sm cursor-pointer"
                        onClick={() => setShowForm(false)}
                    >
                        <form
                            onSubmit={handleSubmit}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-green-50 p-6 rounded-2xl w-[400px] space-y-4"
                        >
                            <h2 className="text-lg font-semibold text-green-700">Add Order</h2>

                            <input placeholder="Order ID"
                                onChange={(e)=>setForm({...form,id:e.target.value})}
                                className="w-full bg-white p-3 rounded-xl
                                focus:ring-2 focus:ring-green-600 outline-none cursor-pointer"/>

                            <input placeholder="Customer Name"
                                onChange={(e)=>setForm({...form,name:e.target.value})}
                                className="w-full bg-white p-3 rounded-xl
                                focus:ring-2 focus:ring-green-600 outline-none cursor-pointer"/>

                            <select
                                onChange={(e)=>setForm({...form,status:e.target.value})}
                                className="w-full bg-white p-3 rounded-xl
                                focus:ring-2 focus:ring-green-600 outline-none cursor-pointer"
                            >
                                <option>Pending</option>
                                <option>Completed</option>
                                <option>Cancelled</option>
                            </select>

                            <input placeholder="Total Price"
                                onChange={(e)=>setForm({...form,price:e.target.value})}
                                className="w-full bg-white p-3 rounded-xl
                                focus:ring-2 focus:ring-green-600 outline-none cursor-pointer"/>

                            <input type="date"
                                onChange={(e)=>setForm({...form,date:e.target.value})}
                                className="w-full bg-white p-3 rounded-xl
                                focus:ring-2 focus:ring-green-600 outline-none cursor-pointer"/>

                            <div className="flex gap-3">
                                <button type="button"
                                    onClick={()=>setShowForm(false)}
                                    className="w-1/2 bg-gray-100 py-2 rounded-lg
                                    cursor-pointer hover:bg-gray-200 active:scale-95">
                                    Cancel
                                </button>

                                <button
                                    className="w-1/2 bg-green-600 text-white py-2 rounded-lg
                                    cursor-pointer hover:bg-green-700 active:scale-95"
                                >
                                    Save
                                </button>
                            </div>
                        </form>
                    </div>
                )}
            </div>
        </>
    );
}