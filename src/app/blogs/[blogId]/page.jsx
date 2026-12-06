import { notFound } from "next/navigation";
import data from "../../../../public/blogs.json";
const blogs = data;

import { Suspense } from "react";

const BlogDetails = ({ params }) => {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <BlogContent params={params} />
    </Suspense>
  );
};

const BlogContent = async ({ params }) => {
  const { blogId } = await params;
  const blog = blogs.find((blog) => blog.id === Number(blogId));

  return (
    <div className="w-[95%] sm:w-[90%] md:w-4/5 lg:w-3/4 max-w-5xl mx-auto my-5 sm:my-8 md:my-10 overflow-hidden rounded-2xl md:rounded-3xl bg-white shadow-xl">
      {blog ? (
        <>
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 px-4 py-8 sm:px-8 sm:py-10 md:p-12 text-white text-center">
            <span className="inline-block bg-white/20 px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold mb-4">
              {blog.category}
            </span>

            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight break-words">
              {blog.title}
            </h1>

            <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-2 sm:gap-5 mt-5 sm:mt-6 text-sm sm:text-base">
              <p>✍️ {blog.author}</p>
              <p>📅 {blog.date}</p>
            </div>
          </div>

          {/* Blog Content */}
          <div className="p-3 sm:p-5 md:p-8">
            {/* Image */}
            <img
              className="w-full h-48 sm:h-64 md:h-80 lg:h-[420px] object-cover rounded-xl md:rounded-2xl shadow-md"
              src={blog.image}
              alt={blog.title}
            />

            {/* Description */}
            <div className="mt-5 sm:mt-7 md:mt-8 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 rounded-xl md:rounded-2xl p-4 sm:p-6 md:p-8 lg:p-10">
              <h2 className="text-xl sm:text-2xl font-bold text-indigo-800 mb-4 sm:mb-5 border-b-2 border-purple-200 pb-3">
                About This Blog
              </h2>

              <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-7 sm:leading-8 text-justify break-words">
                {blog.description}
              </p>
            </div>

            {/* Footer */}
            <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <span className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold">
                {blog.category}
              </span>

              <span className="text-gray-500 text-xs sm:text-sm">
                Published on {blog.date}
              </span>
            </div>
          </div>
        </>
      ) : (
        notFound()
      )}
    </div>
  );
};

export default BlogDetails;
