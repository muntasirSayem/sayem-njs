import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero min-h-[65vh] bg-base-100 px-4 md:px-8 py-10 md:py-16">
        <div className="hero-content text-center">
          <div className="max-w-2xl">
            <div className="badge badge-primary mb-5">
              Welcome to Our Platform
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold">
              Connect With People.
              <span className="text-primary"> Explore More.</span>
            </h1>

            <p className="py-6 text-base-content/70 text-lg">
              Discover amazing people, explore new opportunities, and build
              meaningful connections through our platform.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/users"
                className="btn btn-primary active:scale-95 transition-transform"
              >
                Explore Users
              </Link>
              <Link
                href="/about"
                className="btn btn-outline active:scale-95 transition-transform"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-10 px-4 md:py-16 md:px-8 flex justify-center">
        <div className="stats stats-vertical md:stats-horizontal shadow">
          <div className="stat place-items-center">
            <div className="stat-title">Total Users</div>
            <div className="stat-value text-primary">10K+</div>
            <div className="stat-desc">Growing community</div>
          </div>
          <div className="stat place-items-center">
            <div className="stat-title">Connections</div>
            <div className="stat-value">25K+</div>
            <div className="stat-desc">People connected</div>
          </div>
          <div className="stat place-items-center">
            <div className="stat-title">Satisfaction</div>
            <div className="stat-value text-secondary">98%</div>
            <div className="stat-desc">Positive feedback</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-10 px-4 md:py-16 md:px-8">
        <h2 className="text-3xl font-bold text-center mb-10">What We Offer</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="card bg-base-100 shadow-xl hover:-translate-y-2 transition-transform">
            <div className="card-body items-center text-center">
              <div className="text-5xl">🌐</div>
              <h3 className="card-title">Easy Access</h3>
              <p>Find everything you need in one place.</p>
            </div>
          </div>

          <div className="card bg-base-100 shadow-xl hover:-translate-y-2 transition-transform">
            <div className="card-body items-center text-center">
              <div className="text-5xl">🔒</div>
              <h3 className="card-title">Secure Platform</h3>
              <p>Your information stays safe and protected.</p>
            </div>
          </div>

          <div className="card bg-base-100 shadow-xl hover:-translate-y-2 transition-transform">
            <div className="card-body items-center text-center">
              <div className="text-5xl">🤝</div>
              <h3 className="card-title">Community</h3>
              <p>Connect and grow with amazing people.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="bg-primary text-primary-content py-10 px-4 md:py-16 md:px-8 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>

        <p className="mb-6">Explore our platform and discover something new.</p>

        <Link
          href="/users"
          className="btn btn-neutral active:scale-95 transition-transform"
        >
          Get Started
        </Link>
      </section>
    </>
  );
}
