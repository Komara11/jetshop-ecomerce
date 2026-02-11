"use client";

import { Package, ChevronRight } from "lucide-react";

export function OrderHistory() {
    const orders = [
        { id: "#ORD-7352", date: "Oct 24, 2024", total: 219.00, status: "Delivered", items: 2 },
        { id: "#ORD-7310", date: "Sep 12, 2024", total: 129.50, status: "Delivered", items: 1 },
        { id: "#ORD-7255", date: "Aug 05, 2024", total: 54.00, status: "Processing", items: 3 },
    ];

    return (
        <div className="bg-white rounded-lg border">
            <div className="p-6 border-b">
                <h2 className="text-lg font-bold">Order History</h2>
                <p className="text-sm text-neutral-500">Check the status of your recent orders</p>
            </div>
            <div className="divide-y">
                {orders.map((order) => (
                    <div key={order.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-neutral-50 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-neutral-100 rounded-full">
                                <Package className="w-5 h-5 text-neutral-600" />
                            </div>
                            <div>
                                <h3 className="font-medium text-sm">{order.id}</h3>
                                <p className="text-xs text-neutral-500">{order.date} • {order.items} items</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-6">
                            <span className="font-semibold text-sm">${order.total.toFixed(2)}</span>
                            <span className={`text-xs px-2 py-1 rounded-full font-medium ${order.status === "Delivered" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
                                }`}>
                                {order.status}
                            </span>
                            <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:text-black transition-colors" />
                        </div>
                    </div>
                ))}
            </div>
            <div className="p-4 border-t text-center">
                <button className="text-sm font-medium hover:underline text-neutral-600">View All Orders</button>
            </div>
        </div>
    );
}
