import Link from "next/link";
export const instant = false;

export const metadata = {
  title: "Users",
  description: "See users details.",
};

const UsersPage = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-[90%] max-w-6xl mx-auto my-8">
        {users.map((user) => (
          <Link
            key={user.id}
            href={`/users/${user.id}`}
            className="group bg-white rounded-2xl shadow-md hover:shadow-xl border border-gray-100 overflow-hidden transition-all duration-300 hover:-translate-y-1"
          >
            <div className="h-2 bg-gradient-to-r from-indigo-500 to-purple-600"></div>

            <div className="p-6">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center text-xl font-bold shrink-0">
                  {user.name.charAt(0)}
                </div>

                <div className="min-w-0">
                  <h2 className="text-lg font-bold text-gray-800 truncate">
                    {user.name}
                  </h2>
                  <p className="text-sm text-indigo-500">@{user.username}</p>
                </div>
              </div>

              <div className="space-y-3 text-sm text-gray-600">
                <p className="flex items-center gap-2 min-w-0">
                  <span className="text-indigo-500">✉</span>
                  <span className="truncate">{user.email}</span>
                </p>

                <p className="flex items-center gap-2">
                  <span className="text-indigo-500">⌖</span>
                  <span>{user.address.city}</span>
                </p>

                <p className="flex items-center gap-2 min-w-0">
                  <span className="text-indigo-500">🌐</span>
                  <span className="truncate">{user.website}</span>
                </p>
              </div>

              <div className="border-t border-gray-100 mt-5 pt-4 flex items-center justify-between">
                <span className="text-xs text-gray-400">
                  User ID: {user.id}
                </span>
                <span className="text-sm font-semibold text-indigo-600 group-hover:text-purple-600 transition flex items-center gap-1">
                  View Details
                  <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
};

export default UsersPage;
