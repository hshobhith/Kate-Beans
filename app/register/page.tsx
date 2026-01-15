export default function RegisterPage() {
  return (
    <section className="min-h-screen py-16 px-8">
      <div className="max-w-xl mx-auto">
        <h1 className="text-3xl font-serif mb-8 text-center">
          Course Registration
        </h1>

        <form className="flex flex-col gap-4">
          <input className="border px-4 py-3 rounded" type="text" placeholder="Full Name" />
          <input className="border px-4 py-3 rounded" type="email" placeholder="Email Address" />
          <input className="border px-4 py-3 rounded" type="text" placeholder="Phone Number" />
          <select className="border px-4 py-3 rounded">
            <option>Select Course</option>
            <option>Barista Essentials</option>
            <option>Latte Art Mastery</option>
            <option>Coffee Roasting Deep Dive</option>
          </select>

          <button className="border px-6 py-4 rounded-full hover:bg-black hover:text-white transition">
            Submit
          </button>
        </form>
      </div>
    </section>
  )
}
