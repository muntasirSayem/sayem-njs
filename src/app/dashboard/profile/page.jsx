import React from "react";

const ProfilePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 p-4 sm:p-6 lg:p-8">
      <div className="w-full space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 sm:p-8 text-white shadow-lg">
          <h1 className="text-2xl sm:text-3xl font-bold">Profile</h1>
          <p className="text-indigo-100 mt-2">
            Manage your profile information and account settings.
          </p>
        </div>

        {/* Profile Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="bg-white rounded-2xl shadow-md p-6 text-center">
            <div className="w-28 h-28 mx-auto rounded-full bg-indigo-100 flex items-center justify-center text-4xl font-bold text-indigo-600">
              J
            </div>

            <h2 className="text-xl font-bold text-gray-800 mt-4">
              Mst Jakia Sultana
            </h2>
            <p className="text-gray-500 text-sm mt-1">Administrator</p>

            <span className="inline-block mt-4 px-4 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
              Active Account
            </span>

            <button className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold transition">
              Change Profile Picture
            </button>
          </div>

          {/* Personal Information */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-md p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
              <h2 className="text-xl font-bold text-gray-800">
                Personal Information
              </h2>
              <button className="px-5 py-2 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 rounded-lg font-semibold transition">
                Edit Profile
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-500 mb-2">Full Name</p>
                <p className="font-semibold text-gray-800">Jakia Sultana</p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-2">Email Address</p>
                <p className="font-semibold text-gray-800">
                  jakiaazan18@gmail.com
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-2">Username</p>
                <p className="font-semibold text-gray-800">jakiaAzan</p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-2">Role</p>
                <p className="font-semibold text-gray-800">Administrator</p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-2">Joined Date</p>
                <p className="font-semibold text-gray-800">December 2026</p>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-2">Account Status</p>
                <p className="font-semibold text-green-600">Verified</p>
              </div>
            </div>
          </div>
        </div>

        {/* Account Settings */}
        <div className="bg-white rounded-2xl shadow-md p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Account Settings
          </h2>

          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
              <div>
                <h3 className="font-semibold text-gray-800">Change Password</h3>
                <p className="text-sm text-gray-500 mt-1">
                  Update your account password.
                </p>
              </div>
              <button className="px-5 py-2 border border-indigo-600 text-indigo-600 hover:bg-indigo-50 rounded-lg transition">
                Change
              </button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
              <div>
                <h3 className="font-semibold text-gray-800">
                  Email Notifications
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  Manage your email notification preferences.
                </p>
              </div>
              <button className="px-5 py-2 border border-indigo-600 text-indigo-600 hover:bg-indigo-50 rounded-lg transition">
                Manage
              </button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-semibold text-red-600">Delete Account</h3>
                <p className="text-sm text-gray-500 mt-1">
                  Permanently delete your account.
                </p>
              </div>
              <button className="px-5 py-2 border border-red-500 text-red-500 hover:bg-red-50 rounded-lg transition">
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
