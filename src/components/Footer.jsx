const Footer = () => {
  return (
    <footer className="bg-indigo-600 text-white mt-10">
      {/* Bottom */}
      <div className="border-t border-indigo-500 text-center py-4 text-sm text-indigo-200">
        © {new Date().getFullYear()} My Store. All rights reserved.
      </div>

    </footer>
  )
}

export default Footer