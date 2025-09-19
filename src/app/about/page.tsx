export default function AboutPage() {
  return (
    <section className="text-center py-16 bg-gray-100 rounded-xl shadow-inner">
      <h1 className="text-4xl font-bold mb-6">About Us</h1>
      <img
        src="/khurram.jpg"
        alt="About"
        className="w-30 mx-auto rounded-2xl shadow-lg mb-6"width={100} height={100}
      />
      <p className="text-lg text-gray-700">
        We are learning and improving step by step with Next.js and TailwindCSS.
      </p>
    </section>
  );
}
