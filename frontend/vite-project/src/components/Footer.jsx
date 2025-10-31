export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-indigo-700 to-blue-600 text-white py-3 shadow-inner z-50">
      <div className="container mx-auto text-center text-sm">
        © {new Date().getFullYear()} <span className="font-semibold">Task Tracker</span> — All Rights Reserved.
      </div>
    </footer>
  );
}
