export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white p-4 mt-auto">
      <div className="max-w-7xl mx-auto text-center">
        <p>
          &copy; {new Date().getFullYear()} NEXT-BAZAAR. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
