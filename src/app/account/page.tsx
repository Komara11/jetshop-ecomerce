"use client";

import { OrderHistory } from "@/components/account/OrderHistory";
import { ProfileSettings } from "@/components/account/ProfileSettings";
import { User, Package, Settings, LogOut } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function AccountPage() {
    const [activeTab, setActiveTab] = useState("overview");

    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
            <h1 className="text-3xl font-bold mb-8">My Account</h1>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar */}
                <aside className="w-full md:w-64 flex-shrink-0">
                    <div className="bg-neutral-50 rounded-lg p-2 space-y-1">
                        <button
                            onClick={() => setActiveTab("overview")}
                            className={cn(
                                "w-full flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-colors",
                                activeTab === "overview" ? "bg-white text-black shadow-sm" : "text-neutral-500 hover:text-black hover:bg-white/50"
                            )}
                        >
                            <User className="w-4 h-4" /> Overview
                        </button>
                        <button
                            onClick={() => setActiveTab("orders")}
                            className={cn(
                                "w-full flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-colors",
                                activeTab === "orders" ? "bg-white text-black shadow-sm" : "text-neutral-500 hover:text-black hover:bg-white/50"
                            )}
                        >
                            <Package className="w-4 h-4" /> Orders
                        </button>
                        <button
                            onClick={() => setActiveTab("settings")}
                            className={cn(
                                "w-full flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-colors",
                                activeTab === "settings" ? "bg-white text-black shadow-sm" : "text-neutral-500 hover:text-black hover:bg-white/50"
                            )}
                        >
                            <Settings className="w-4 h-4" /> Settings
                        </button>
                        <div className="pt-4 mt-4 border-t border-neutral-200">
                            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium text-red-500 hover:bg-red-50 transition-colors">
                                <LogOut className="w-4 h-4" /> Sign Out
                            </button>
                        </div>
                    </div>
                </aside>

                {/* Content */}
                <div className="flex-1 space-y-8">
                    {activeTab === "overview" && (
                        <div className="space-y-8">
                            <div className="bg-black text-white p-8 rounded-lg">
                                <h2 className="text-2xl font-bold mb-2">Welcome back, Alex</h2>
                                <p className="text-neutral-300">You have 2 items in your cart and 1 order in transit.</p>
                            </div>
                            <OrderHistory />
                        </div>
                    )}

                    {activeTab === "orders" && <OrderHistory />}

                    {activeTab === "settings" && (
                        <div className="space-y-6">
                            <ProfileSettings />
                            <div className="bg-white rounded-lg border p-6">
                                <h2 className="text-lg font-bold mb-4">Saved Addresses</h2>
                                <div className="p-4 border rounded-md border-neutral-200 relative mb-4">
                                    <span className="absolute top-4 right-4 text-xs font-bold bg-neutral-100 px-2 py-1 rounded">Default</span>
                                    <h3 className="font-medium">Home</h3>
                                    <p className="text-sm text-neutral-500 mt-1">
                                        123 Main St, Apt 4B<br />
                                        New York, NY 10001
                                    </p>
                                    <div className="mt-4 flex gap-4 text-sm font-medium">
                                        <button className="text-neutral-600 hover:text-black">Edit</button>
                                        <button className="text-red-500 hover:text-red-600">Delete</button>
                                    </div>
                                </div>
                                <button className="text-sm font-medium decoration-1 underline underline-offset-4">Add New Address</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
