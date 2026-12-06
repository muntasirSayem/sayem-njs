const ContactPage = () => {
  return (
    <>
      {/* Contact Section */}
      <section className="py-10 px-4 md:py-16 md:px-8 bg-base-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="badge badge-primary mb-3">Contact Us</span>
            <h2 className="text-3xl md:text-4xl font-bold">Get In Touch</h2>
            <p className="mt-4 text-base-content/70">
              Have a question? We would love to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Contact Information */}
            <div className="bg-base-200 rounded-2xl p-6 md:p-8">
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>

              <div className="space-y-6">
                <div className="flex gap-4 items-center">
                  <div className="text-2xl">📍</div>
                  <div>
                    <h4 className="font-bold">Address</h4>
                    <p className="text-base-content/70">Dhaka, Bangladesh</p>
                  </div>
                </div>

                <div className="flex gap-4 items-center">
                  <div className="text-2xl">📧</div>
                  <div>
                    <h4 className="font-bold">Email</h4>
                    <a
                      href="mailto:contact@example.com"
                      className="text-primary hover:underline"
                    >
                      contact@example.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 items-center">
                  <div className="text-2xl">📞</div>
                  <div>
                    <h4 className="font-bold">Phone</h4>
                    <a
                      href="tel:+8801700000000"
                      className="text-primary hover:underline"
                    >
                      +880 1700-000000
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 items-center">
                  <div className="text-2xl">🕒</div>
                  <div>
                    <h4 className="font-bold">Working Hours</h4>
                    <p className="text-base-content/70">
                      Saturday - Thursday, 9 AM - 5 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="card bg-base-200 shadow-sm">
              <div className="card-body">
                <h3 className="text-2xl font-bold mb-2">Send Us a Message</h3>

                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Your Name</legend>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="input w-full"
                  />
                </fieldset>

                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Your Email</legend>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="input w-full"
                  />
                </fieldset>

                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Subject</legend>
                  <input
                    type="text"
                    placeholder="Enter subject"
                    className="input w-full"
                  />
                </fieldset>

                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Message</legend>
                  <textarea
                    className="textarea w-full h-32"
                    placeholder="Write your message..."
                  ></textarea>
                </fieldset>

                <button className="btn btn-primary mt-4 active:scale-95 transition-transform">
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
