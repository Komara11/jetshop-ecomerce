export function ProfileSettings() {
    return (
        <div className="bg-white rounded-lg border">
            <div className="p-6 border-b">
                <h2 className="text-lg font-bold">Account Details</h2>
                <p className="text-sm text-neutral-500">Manage your personal information</p>
            </div>
            <div className="p-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="text-xs text-neutral-500 mb-1 block">First Name</label>
                        <input type="text" defaultValue="Alex" className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-black" />
                    </div>
                    <div>
                        <label className="text-xs text-neutral-500 mb-1 block">Last Name</label>
                        <input type="text" defaultValue="Morgan" className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-black" />
                    </div>
                </div>
                <div>
                    <label className="text-xs text-neutral-500 mb-1 block">Email Address</label>
                    <input type="email" defaultValue="alex.morgan@example.com" className="w-full px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-black" />
                </div>
                <button className="px-4 py-2 bg-black text-white text-sm font-medium rounded-md hover:bg-neutral-800 transition-colors">
                    Save Changes
                </button>
            </div>
        </div>
    );
}
