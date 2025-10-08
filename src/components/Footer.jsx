export default function Footer() {
  return (
    <footer className="bg-white shadow-inner py-4 mt-10">
      <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} ZapKart. All rights reserved.
      </div>
    </footer>
  );
}
