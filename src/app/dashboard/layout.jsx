"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const DashboardLayout = ({ children }) => {
  const pathName = usePathname();
  console.log(pathName);

  return (
    <>
      <div className="drawer lg:drawer-open min-h-screen">
        <input id="my-drawer-3" type="checkbox" className="drawer-toggle" />
        <div className="drawer-content flex flex-col min-w-0 w-full min-h-screen">
          {/* Page content here */}
          <div className="flex flex-col min-w-0 w-full bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50">
            <label
              htmlFor="my-drawer-3"
              className="btn btn-sm lg:hidden self-center mt-4 bg-slate-900 text-white border-none shadow-md hover:bg-indigo-700 transition-all duration-300 active:scale-95"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </label>
          </div>
          <div className="flex-1">{children}</div>
        </div>
        <div className="drawer-side z-60">
          <label
            htmlFor="my-drawer-3"
            aria-label="close sidebar"
            className="drawer-overlay"
          ></label>
          <ul className="menu bg-base-200 min-h-full w-80 p-4">
            {/* Sidebar content here */}
            <li>
              <Link
                className={
                  pathName === "/dashboard"
                    ? "bg-indigo-600 text-white shadow-md ring-2 ring-indigo-300 transition-all duration-300 ease-in-out hover:scale-105 active:scale-95"
                    : ""
                }
                href="/dashboard"
              >
                Dashboard Home
              </Link>
            </li>
            <li>
              <Link
                className={
                  pathName === "/dashboard/profile"
                    ? "bg-indigo-600 text-white shadow-md ring-2 ring-indigo-300 transition-all duration-300 ease-in-out hover:scale-105 active:scale-95"
                    : ""
                }
                href="/dashboard/profile"
              >
                Profile
              </Link>
            </li>
            <li>
              <Link
                className={
                  pathName === "/dashboard/revenue"
                    ? "bg-indigo-600 text-white shadow-md ring-2 ring-indigo-300 transition-all duration-300 ease-in-out hover:scale-105 active:scale-95"
                    : ""
                }
                href="/dashboard/revenue"
              >
                Revenue
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default DashboardLayout;
