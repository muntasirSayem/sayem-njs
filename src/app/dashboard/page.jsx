const DashboardPage = () => {
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 p-4 sm:p-6 lg:p-8">
        <div className="w-full space-y-8">
          {/* Welcome Section */}
          <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 rounded-3xl p-6 sm:p-8 text-white shadow-lg">
            <p className="text-sm sm:text-base text-white/80">
              Welcome to your dashboard
            </p>

            <h1 className="text-2xl sm:text-4xl font-extrabold mt-2">
              Dashboard Overview 👋
            </h1>

            <p className="mt-3 text-sm sm:text-base text-white/80 max-w-2xl">
              Manage your blogs, monitor your activities, and keep everything
              organized from one place.
            </p>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-white rounded-2xl p-5 shadow-md border-l-4 border-indigo-500">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-500 text-sm">Total Blogs</p>
                  <h2 className="text-3xl font-bold text-indigo-600 mt-2">
                    20
                  </h2>
                </div>
                <div className="bg-indigo-100 text-indigo-600 p-4 rounded-xl text-2xl">
                  📝
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-4">
                Total published blogs
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-md border-l-4 border-green-500">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-500 text-sm">Total Views</p>
                  <h2 className="text-3xl font-bold text-green-600 mt-2">
                    12.5K
                  </h2>
                </div>
                <div className="bg-green-100 text-green-600 p-4 rounded-xl text-2xl">
                  👁️
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-4">Overall blog views</p>
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-md border-l-4 border-orange-500">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-500 text-sm">Categories</p>
                  <h2 className="text-3xl font-bold text-orange-500 mt-2">
                    10
                  </h2>
                </div>
                <div className="bg-orange-100 text-orange-500 p-4 rounded-xl text-2xl">
                  📂
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-4">
                Available blog categories
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-md border-l-4 border-pink-500">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-500 text-sm">Total Authors</p>
                  <h2 className="text-3xl font-bold text-pink-500 mt-2">20</h2>
                </div>
                <div className="bg-pink-100 text-pink-500 p-4 rounded-xl text-2xl">
                  👥
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-4">Contributing authors</p>
            </div>
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Activity */}
            <div className="lg:col-span-2 bg-white rounded-2xl p-5 sm:p-7 shadow-md">
              <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-800">
                    Recent Activity
                  </h2>
                  <p className="text-sm text-gray-400 mt-1">
                    Your latest dashboard activities
                  </p>
                </div>
                <span className="bg-indigo-100 text-indigo-600 text-xs font-semibold px-3 py-2 rounded-full">
                  Overview
                </span>
              </div>

              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="bg-indigo-100 text-indigo-600 p-3 rounded-xl">
                    📝
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-700 text-sm sm:text-base">
                      New blog published
                    </p>
                    <p className="text-xs text-gray-400">
                      The Importance of Digital Journalism
                    </p>
                  </div>
                  <span className="text-xs text-gray-400">Today</span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-green-100 text-green-600 p-3 rounded-xl">
                    👁️
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-700 text-sm sm:text-base">
                      Blog views increased
                    </p>
                    <p className="text-xs text-gray-400">
                      Your content reached more readers
                    </p>
                  </div>
                  <span className="text-xs text-gray-400">Yesterday</span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-orange-100 text-orange-600 p-3 rounded-xl">
                    📂
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-700 text-sm sm:text-base">
                      Category updated
                    </p>
                    <p className="text-xs text-gray-400">Technology</p>
                  </div>
                  <span className="text-xs text-gray-400">2 days ago</span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-pink-100 text-pink-600 p-3 rounded-xl">
                    👤
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-700 text-sm sm:text-base">
                      Profile information updated
                    </p>
                    <p className="text-xs text-gray-400">Account details</p>
                  </div>
                  <span className="text-xs text-gray-400">3 days ago</span>
                </div>
              </div>
            </div>

            {/* Quick Overview */}
            <div className="bg-white rounded-2xl p-5 sm:p-7 shadow-md">
              <h2 className="text-xl font-bold text-gray-800 mb-2">
                Quick Overview
              </h2>
              <p className="text-sm text-gray-400 mb-6">
                Your blog distribution
              </p>

              <div className="space-y-5">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Journalism</span>
                    <span className="font-semibold text-indigo-600">40%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="bg-indigo-500 h-2 rounded-full w-[40%]"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Technology</span>
                    <span className="font-semibold text-green-600">30%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full w-[30%]"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Media Studies</span>
                    <span className="font-semibold text-orange-500">20%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full w-[20%]"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Others</span>
                    <span className="font-semibold text-pink-500">10%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="bg-pink-500 h-2 rounded-full w-[10%]"></div>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl p-5 text-white">
                <h3 className="font-bold text-lg">Keep Creating! 🚀</h3>
                <p className="text-sm text-white/80 mt-2">
                  Great content builds great communities. Keep sharing your
                  ideas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardPage;
