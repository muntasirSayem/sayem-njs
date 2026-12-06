import { notFound } from "next/navigation";
export const instant = false;

const UserDetails = async ({ params }) => {
  const { userId } = await params;
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/users/${userId}`,
  );
  const user = await res.json();
  if (!user.id) {
    notFound();
  }
  return (
    <div className="w-[95%] max-w-5xl mx-auto my-8">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-t-3xl p-6 sm:p-8 text-white">
        <div className="flex flex-col sm:flex-row items-center gap-5">
          <div className="w-20 h-20 rounded-full bg-white/20 border-2 border-white/40 flex items-center justify-center text-3xl font-bold">
            {user.name.charAt(0)}
          </div>

          <div className="text-center sm:text-left">
            <h1 className="text-2xl sm:text-3xl font-bold">{user.name}</h1>
            <p className="text-indigo-100 mt-1">@{user.username}</p>
            <span className="inline-block mt-3 bg-white/20 px-3 py-1 rounded-full text-sm">
              User ID: {user.id}
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-b-3xl shadow-xl p-5 sm:p-8 space-y-8">
        {/* Personal Information */}
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-5 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-indigo-600 rounded-full"></span>
            Personal Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-indigo-50 rounded-xl p-4">
              <p className="text-sm text-indigo-500">Email Address</p>
              <p className="font-semibold text-gray-800 mt-1 break-all">
                {user.email}
              </p>
            </div>

            <div className="bg-purple-50 rounded-xl p-4">
              <p className="text-sm text-purple-500">Username</p>
              <p className="font-semibold text-gray-800 mt-1">
                {user.username}
              </p>
            </div>

            <div className="bg-blue-50 rounded-xl p-4">
              <p className="text-sm text-blue-500">Phone Number</p>
              <p className="font-semibold text-gray-800 mt-1">{user.phone}</p>
            </div>

            <div className="bg-pink-50 rounded-xl p-4">
              <p className="text-sm text-pink-500">Website</p>
              <a
                href={`https://${user.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-gray-800 mt-1 block hover:text-indigo-600 break-all"
              >
                {user.website}
              </a>
            </div>
          </div>
        </section>

        {/* Address */}
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-5 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-purple-600 rounded-full"></span>
            Address
          </h2>

          <div className="bg-gray-50 rounded-xl p-5 space-y-3">
            <p className="text-gray-700">
              <strong>Street:</strong> {user.address.street},{" "}
              {user.address.suite}
            </p>
            <p className="text-gray-700">
              <strong>City:</strong> {user.address.city}
            </p>
            <p className="text-gray-700">
              <strong>Zip Code:</strong> {user.address.zipcode}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-gray-200">
              <p className="text-sm text-gray-600">
                Latitude:{" "}
                <span className="font-semibold text-gray-800">
                  {user.address.geo.lat}
                </span>
              </p>
              <p className="text-sm text-gray-600">
                Longitude:{" "}
                <span className="font-semibold text-gray-800">
                  {user.address.geo.lng}
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* Company */}
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-5 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-pink-600 rounded-full"></span>
            Company Information
          </h2>

          <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-5">
            <h3 className="text-lg font-bold text-gray-800">
              {user.company.name}
            </h3>

            <p className="text-gray-600 mt-3">{user.company.catchPhrase}</p>

            <div className="mt-4 inline-block bg-white px-4 py-2 rounded-lg text-sm text-indigo-600 font-medium">
              {user.company.bs}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default UserDetails;
