import Image from "next/image";
import sche from "../../../public/sche.jpeg";
import Link from "next/link";

const AboutPage = () => {
  return (
    <>
      {/* About Section */}
      <section className="py-10 px-4 md:py-16 md:px-8 bg-base-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="badge badge-primary mb-3">About Us</span>
            <h2 className="text-3xl md:text-4xl font-bold">Who We Are</h2>
            <p className="mt-4 text-base-content/70 max-w-2xl mx-auto">
              We are a platform dedicated to connecting people and creating
              meaningful opportunities through technology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="text-center sm:text-left">
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-base-content/70 leading-relaxed mb-5">
                Our mission is to make communication easier, build stronger
                communities, and help people discover new opportunities.
              </p>

              <Link
                href="/users"
                className="btn btn-primary active:scale-95 transition-transform"
              >
                Meet Our Users
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-primary/10 rounded-2xl p-6 text-center">
                <div className="text-4xl mb-3">🎯</div>
                <h4 className="font-bold text-lg">Our Vision</h4>
                <p className="text-sm mt-2 text-base-content/70">
                  A connected world for everyone.
                </p>
              </div>

              <div className="bg-secondary/10 rounded-2xl p-6 text-center">
                <div className="text-4xl mb-3">💡</div>
                <h4 className="font-bold text-lg">Innovation</h4>
                <p className="text-sm mt-2 text-base-content/70">
                  Making connections smarter and easier.
                </p>
              </div>

              <div className="bg-accent/10 rounded-2xl p-6 text-center">
                <div className="text-4xl mb-3">🤝</div>
                <h4 className="font-bold text-lg">Community</h4>
                <p className="text-sm mt-2 text-base-content/70">
                  Growing together through collaboration.
                </p>
              </div>

              <div className="bg-info/10 rounded-2xl p-6 text-center">
                <div className="text-4xl mb-3">🔒</div>
                <h4 className="font-bold text-lg">Trust</h4>
                <p className="text-sm mt-2 text-base-content/70">
                  Keeping our community safe and secure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;
