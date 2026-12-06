"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const Navbar = () => {
  const pathName = usePathname();
  console.log("showww", pathName);

  const links = (
    <>
      <li>
        <Link
          className={
            pathName === "/"
              ? "bg-indigo-600 text-white shadow-md ring-2 ring-indigo-300 transition-all duration-300 ease-in-out hover:scale-105 active:scale-95"
              : ""
          }
          href="/"
        >
          Home
        </Link>
      </li>
      <li>
        <Link
          className={
            pathName === "/about"
              ? "bg-indigo-600 text-white shadow-md ring-2 ring-indigo-300 transition-all duration-300 ease-in-out hover:scale-105 active:scale-95"
              : ""
          }
          href="/about"
        >
          About
        </Link>
      </li>
      <li>
        <Link
          className={
            pathName === "/contact"
              ? "bg-indigo-600 text-white shadow-md ring-2 ring-indigo-300 transition-all duration-300 ease-in-out hover:scale-105 active:scale-95"
              : ""
          }
          href="/contact"
        >
          Contact
        </Link>
      </li>
      <li>
        <Link
          className={
            pathName.startsWith("/blogs")
              ? "bg-indigo-600 text-white shadow-md ring-2 ring-indigo-300 transition-all duration-300 ease-in-out hover:scale-105 active:scale-95"
              : ""
          }
          href="/blogs"
        >
          Blogs
        </Link>
      </li>
      <li>
        <Link
          className={
            pathName.startsWith("/dashboard")
              ? "bg-indigo-600 text-white shadow-md ring-2 ring-indigo-300 transition-all duration-300 ease-in-out hover:scale-105 active:scale-95"
              : ""
          }
          href="/dashboard"
        >
          Dashboard
        </Link>
      </li>
      <li>
        <Link
          className={
            pathName.startsWith("/users")
              ? "bg-indigo-600 text-white shadow-md ring-2 ring-indigo-300 transition-all duration-300 ease-in-out hover:scale-105 active:scale-95"
              : ""
          }
          href="/users"
        >
          Users
        </Link>
      </li>
    </>
  );
  return (
    <>
      <div className="navbar sticky top-0 z-50 bg-base-100 shadow-md">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                aria-label="Menu"
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={-1}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <Link href="/" className="btn btn-ghost text-xl">
            daisyUI
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>
        <Link href="/dashboard/profile" className="navbar-end">
          <button
            className={
              pathName === "/dashboard/profile"
                ? "btn transition-all duration-300 ease-in-out hover:scale-105 active:scale-95"
                : "btn bg-indigo-600 text-white shadow-md ring-2 ring-indigo-300"
            }
          >
            Profile
          </button>
        </Link>
      </div>
    </>
  );
};

export default Navbar;
