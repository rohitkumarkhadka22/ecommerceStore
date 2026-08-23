import { NavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Package,
  FolderOpen,
  ShoppingCart,
} from "lucide-react";

function AdminDashboard() {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/admin",
      icon: LayoutDashboard,
    },
    {
      name: "Users",
      path: "/admin/users",
      icon: Users,
    },
    {
      name: "Products",
      path: "/admin/products",
      icon: Package,
    },
    {
      name: "Categories",
      path: "/admin/categories",
      icon: FolderOpen,
    },
    {
      name: "Orders",
      path: "/admin/orders",
      icon: ShoppingCart,
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* =========================
          SIDEBAR
      ========================= */}

      <aside className="fixed top-0 left-0 flex h-screen w-64 flex-col bg-gray-950 text-white">
        {/* LOGO */}

        <div className="border-b border-gray-800 px-6 py-6">
          <h1 className="text-2xl font-bold tracking-wide">CULTURE444</h1>

          <p className="mt-1 text-xs tracking-widest text-gray-500 uppercase">
            Admin Panel
          </p>
        </div>

        {/* MENU */}

        <nav className="flex-1 px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold tracking-widest text-gray-500 uppercase">
            Management
          </p>

          <div className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/admin"}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-white text-gray-950"
                        : "text-gray-400 hover:bg-gray-900 hover:text-white"
                    }`
                  }
                >
                  <Icon size={19} strokeWidth={1.8} />

                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </div>
        </nav>

        {/* FOOTER */}

        <div className="border-t border-gray-800 px-6 py-5">
          <p className="text-xs text-gray-500">CULTURE444 Admin</p>
        </div>
      </aside>

      {/* =========================
          MAIN CONTENT
      ========================= */}

      <main className="ml-64 min-h-screen flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminDashboard;
