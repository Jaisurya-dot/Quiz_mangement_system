import { FiHome, FiGrid, FiFolder, FiPieChart, FiSettings, FiHelpCircle, FiExternalLink } from "react-icons/fi";
import { useNavigate, useLocation, Link } from "react-router-dom";

const mainItems = [
    { label: "Dashboard", icon: FiGrid, path: "/admin/dashboard" },
    { label: "Questions", icon: FiHome, path: "/exams/questions" },
    { label: "Users", icon: FiFolder, path: "/user" },
];

 

export default function Sidebar() {
    const navigate = useNavigate();
    const location = useLocation();

    const handleNavigation = (item) => {
        if (item.action === "logout") {
            // Placeholder for logout logic
            console.log("Logging out...");
            return;
        }
        if (item.path) {
            navigate(item.path);
        }
    };

    return (
        <aside
            className="
            
        h-screen w-72 flex flex-col border-r
        bg-gray-600 shadow-lg
        backdrop-blur-xl backdrop-saturate-150
        border-white/20 
        sticky top-0
        z-50
      "
        >
            {/* Logo */}
            <div className="flex items-center gap-3 px-4 pt-6 pb-6">
                <div className="h-9 w-9 rounded-2xl bg-gradient-to-br ab from-indigo-500 to-violet-600 shadow-inner" />
                <span className="font-bold text-xl text-white drop-shadow-sm tracking-tight">
                    Quiz Portal
                </span>
            </div>

            {/* Menu */}
            <nav className="flex-1 px-3 space-y-6 overflow-y-auto">
                {/* Main */}
                <div className="space-y-1.5">
                    <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Main Menu</p>
                    {mainItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;
                        return (
                            <button
                                key={item.label}
                                onClick={() => handleNavigation(item)}
                                className={`
                  flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium
                  transition-all duration-200
                  ${isActive
                                        ? "bg-white/20 text-white shadow-md border border-white/10"
                                        : "text-gray-300 hover:bg-white/10 hover:text-white"
                                    }
                `}
                            >
                                <Icon className={`h-5 w-5 ${isActive ? "text-indigo-200" : "text-gray-400"}`} />
                                <span>{item.label}</span>
                            </button>
                        );
                    })}
                </div>

                

                {/* Other */}
                
            </nav>

            {/* User card */}
            <div className="border-t border-white/10 p-4">
                <button className="flex w-full items-center gap-3 rounded-2xl bg-white/5 p-3 text-gray-100 hover:bg-white/10 transition border border-white/5 hover:border-white/20">
                    <div className="relative shrink-0">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 text-white font-bold">
                            OR
                        </div>
                        <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-slate-900 bg-emerald-400" />
                    </div>
                    <div className="flex flex-col items-start overflow-hidden">
                        <span className="text-sm font-semibold text-white truncate w-full text-left">
                            Olivia Rhye
                        </span>
                        <span className="text-xs text-gray-400 truncate w-full text-left">
                            olivia@untitledui.com
                        </span>
                    </div>
                </button>
            </div>

        </aside>
    );
}
