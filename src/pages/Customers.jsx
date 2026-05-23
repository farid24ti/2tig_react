import PageHeader from "../components/PageHeader";
import customersData from "../data/customers.json";
import { useState } from "react";

export default function Customers() {
    const [customers, setCustomers] = useState(customersData);
    const [showForm, setShowForm] = useState(false);

    const [form, setForm] = useState({
        id: "",
        name: "",
        email: "",
        phone: "",
        loyalty: "Bronze"
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        setCustomers([...customers, form]);
        setShowForm(false);
    };

    const getStyle = (loyalty) => {
        switch (loyalty) {
            case "Gold": return "bg-amber-100 text-amber-700";
            case "Silver": return "bg-gray-200 text-gray-700";
            case "Bronze": return "bg-orange-100 text-orange-700";
            default: return "";
        }
    };

    return (
        <>
            <PageHeader />

            <div className="p-6 bg-green-50 h-screen flex flex-col">

                <div className="flex justify-between mb-4">
                    <h1 className="text-2xl font-semibold text-gray-700">Customers</h1>

                    <button
                        onClick={() => setShowForm(true)}
                        className="bg-green-100 text-green-700 px-5 py-2 rounded-lg
                        cursor-pointer transition hover:bg-green-200 active:scale-95"
                    >
                        Add Customer
                    </button>
                </div>

                <div className="bg-green-600 text-white rounded-xl px-4 py-3 grid grid-cols-5 text-sm font-semibold mb-2">
                    <span>ID</span>
                    <span>Name</span>
                    <span>Email</span>
                    <span>Phone</span>
                    <span>Loyalty</span>
                </div>

                <div className="flex-1 overflow-y-auto space-y-3 pr-2">
                    {customers.map((c, i) => (
                        <div key={i}
                            className="bg-white rounded-xl px-4 py-3 grid grid-cols-5 items-center
                            shadow-sm hover:shadow-md transition cursor-pointer"
                        >
                            <span>{c.id}</span>

                            <div className="flex items-center gap-3">
                                <img src={`https://i.pravatar.cc/40?img=${i}`} className="w-9 h-9 rounded-full"/>
                                <span>{c.name}</span>
                            </div>

                            <span>{c.email}</span>
                            <span>{c.phone}</span>

                            <span>
                                <span className={`inline-flex px-3 py-1 rounded-full text-xs ${getStyle(c.loyalty)}`}>
                                    {c.loyalty}
                                </span>
                            </span>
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
                            <h2 className="text-lg font-semibold text-green-700">Add Customer</h2>

                            <input placeholder="ID"
                                onChange={(e)=>setForm({...form,id:e.target.value})}
                                className="w-full bg-white p-3 rounded-xl focus:ring-2 focus:ring-green-600 outline-none cursor-pointer"/>

                            <input placeholder="Name"
                                onChange={(e)=>setForm({...form,name:e.target.value})}
                                className="w-full bg-white p-3 rounded-xl focus:ring-2 focus:ring-green-600 outline-none cursor-pointer"/>

                            <input placeholder="Email"
                                onChange={(e)=>setForm({...form,email:e.target.value})}
                                className="w-full bg-white p-3 rounded-xl focus:ring-2 focus:ring-green-600 outline-none cursor-pointer"/>

                            <input placeholder="Phone"
                                onChange={(e)=>setForm({...form,phone:e.target.value})}
                                className="w-full bg-white p-3 rounded-xl focus:ring-2 focus:ring-green-600 outline-none cursor-pointer"/>

                            <select
                                onChange={(e)=>setForm({...form,loyalty:e.target.value})}
                                className="w-full bg-white p-3 rounded-xl focus:ring-2 focus:ring-green-600 outline-none cursor-pointer"
                            >
                                <option>Bronze</option>
                                <option>Silver</option>
                                <option>Gold</option>
                            </select>

                            <div className="flex gap-3">
                                <button type="button"
                                    onClick={()=>setShowForm(false)}
                                    className="w-1/2 bg-gray-100 py-2 rounded-lg cursor-pointer hover:bg-gray-200 active:scale-95">
                                    Cancel
                                </button>

                                <button
                                    className="w-1/2 bg-green-600 text-white py-2 rounded-lg cursor-pointer hover:bg-green-700 active:scale-95"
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