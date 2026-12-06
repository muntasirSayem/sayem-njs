import Link from "next/link";
import data from "../../../public/blogs.json";
// const blogs = [
//   {
//     id: 1,
//     title: "The Importance of Digital Journalism",
//     author: "Sayem",
//     category: "Journalism",
//     date: "2026-12-01",
//     image: "https://picsum.photos/600/400?random=1",
//     description:
//       "Digital journalism has transformed how news is produced, distributed, and consumed in the modern world.",
//   },
//   {
//     id: 2,
//     title: "The Rise of Social Media",
//     author: "Rahim",
//     category: "Technology",
//     date: "2026-12-02",
//     image: "https://picsum.photos/600/400?random=2",
//     description:
//       "Social media platforms have become powerful tools for communication, information sharing, and public engagement.",
//   },
//   {
//     id: 3,
//     title: "Why Media Literacy Matters",
//     author: "Karim",
//     category: "Media Studies",
//     date: "2026-12-03",
//     image: "https://picsum.photos/600/400?random=3",
//     description:
//       "Media literacy helps people identify misinformation, evaluate sources, and make informed decisions.",
//   },
//   {
//     id: 4,
//     title: "The Future of Online News",
//     author: "Nusrat",
//     category: "News",
//     date: "2026-12-04",
//     image: "https://picsum.photos/600/400?random=4",
//     description:
//       "Online news is continuously evolving through technological innovation and changing audience preferences.",
//   },
// ];

const BlogsPage = async () => {
  const blogs = data;
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-center w-4/5 mx-auto my-8">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 flex flex-col"
          >
            <div className="h-2 bg-gradient-to-r from-blue-500 to-indigo-500"></div>

            <div className="p-5 flex flex-col flex-1 gap-3">
              <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full w-fit">
                {blog.category}
              </span>

              <h3 className="text-lg font-bold text-gray-800 leading-snug">
                {blog.title}
              </h3>

              <div className="flex items-center justify-between text-sm text-gray-500 mt-auto pt-3 border-t border-gray-100">
                <p>By {blog.author}</p>
                <p>{blog.date}</p>
              </div>

              <Link
                href={`/blogs/${blog.id}`}
                className="group mt-2 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm py-2.5 px-4 rounded-xl transition-colors"
              >
                Read More
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default BlogsPage;
