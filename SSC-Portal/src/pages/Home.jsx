const Home = ({ setCurrentPage }) => {
  return (
    <>
      <section className="bg-linear-to-br from-blue-600 to-blue-800 text-white py-20 text-center">
        <h1 className="text-5xl font-bold mb-4">Welcome to SSC Portal</h1>
        <p className="max-w-2xl mx-auto text-blue-100">
          Centralized student services, reports, announcements, and evaluations.
        </p>
        
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-3 gap-6">
        <QuickCard
          title="Submit Reports"
          desc="Disciplinary & Lost and Found"
          action={() => setCurrentPage("reports")}
        />
        <QuickCard
          title="Announcements"
          desc="Lost & Found updates"
          action={() => setCurrentPage("announcements")}
        />
        <QuickCard
          title="Evaluation"
          desc="Give feedback on events"
          action={() => setCurrentPage("evaluation")}
        />
      </section>
    </>
  );
};

const QuickCard = ({ title, desc, action }) => (
  <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg">
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-gray-600 mb-4">{desc}</p>
    <button onClick={action} className="text-blue-600 font-semibold">
      Open →
    </button>
  </div>
);

export default Home;
