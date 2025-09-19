export default function HomePage() {
  return (
    <section className="text-center py-16">
      <h1 className="text-4xl font-bold mb-6">Welcome to My Website</h1>
      <img
        src="/khurram.jpg"
        alt="Home"
        className="w-20 mx-auto rounded-2xl shadow-lg mb-3" width={100} height={100}
      />
      <p className="text-lg text-gray-700">
        This is the homepage of my first Next.js project, now improved!
      </p>
    </section>
  );
}
