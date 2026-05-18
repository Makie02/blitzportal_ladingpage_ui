import { useState } from 'react';

const BookDemo = () => {
  const [form, setForm] = useState({ fname: '', lname: '', company: '', email: '', users: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fname || !form.email) {
      alert('Please fill in at least your name and email.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <section id="demo" className="bg-blitz-bg border-t border-blitz-border py-16 px-8">
      <div className="bg-white border border-blitz-border rounded-2xl p-8 max-w-md mx-auto">
        <h2 className="font-heading text-xl font-semibold text-center text-gray-800 mb-1">
          Book a demo
        </h2>
        <p className="text-center text-sm text-gray-500 mb-6">
          See BLITZ Portal in action. Fill out the form and our team will reach out within 1 business day.
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit}>
            {/* Name row */}
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div className="flex flex-col gap-1">
                <label className="text-xs text-gray-600">First name</label>
                <input
                  name="fname"
                  type="text"
                  placeholder="Juan"
                  value={form.fname}
                  onChange={handleChange}
                  className="bg-blitz-bg border border-blitz-border rounded-lg px-3 py-2 text-sm text-gray-800 outline-none focus:border-blitz-light transition"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs text-gray-600">Last name</label>
                <input
                  name="lname"
                  type="text"
                  placeholder="dela Cruz"
                  value={form.lname}
                  onChange={handleChange}
                  className="bg-blitz-bg border border-blitz-border rounded-lg px-3 py-2 text-sm text-gray-800 outline-none focus:border-blitz-light transition"
                />
              </div>
            </div>

            {/* Company */}
            <div className="flex flex-col gap-1 mb-3">
              <label className="text-xs text-gray-600">Company name</label>
              <input
                name="company"
                type="text"
                placeholder="Your company"
                value={form.company}
                onChange={handleChange}
                className="bg-blitz-bg border border-blitz-border rounded-lg px-3 py-2 text-sm text-gray-800 outline-none focus:border-blitz-light transition"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1 mb-3">
              <label className="text-xs text-gray-600">Email address</label>
              <input
                name="email"
                type="email"
                placeholder="juan@company.com"
                value={form.email}
                onChange={handleChange}
                className="bg-blitz-bg border border-blitz-border rounded-lg px-3 py-2 text-sm text-gray-800 outline-none focus:border-blitz-light transition"
              />
            </div>

            {/* Users */}
            <div className="flex flex-col gap-1 mb-5">
              <label className="text-xs text-gray-600">Number of users</label>
              <select
                name="users"
                value={form.users}
                onChange={handleChange}
                className="bg-blitz-bg border border-blitz-border rounded-lg px-3 py-2 text-sm text-gray-800 outline-none focus:border-blitz-light transition"
              >
                <option value="">Select range</option>
                <option>1 – 10</option>
                <option>11 – 50</option>
                <option>51 – 100</option>
                <option>100+</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-blitz-light hover:bg-[#1A90C5] text-white font-semibold text-sm py-3 rounded-lg transition"
            >
              Request a demo
            </button>
          </form>
        ) : (
          <div className="bg-green-50 border border-green-300 rounded-xl p-6 text-center">
            <p className="font-heading font-semibold text-green-800 text-base mb-1">
              Request received!
            </p>
            <p className="text-sm text-green-700">
              Our team will contact you within 1 business day. Thank you!
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default BookDemo;