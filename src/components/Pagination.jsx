const Pagination = ({ page, totalPage, setPage }) => {
  const maxVisible = 5

  const getPages = () => {
    let start = Math.max(1, page - Math.floor(maxVisible / 2))
    let end = start + maxVisible - 1

    if (end > totalPage) {
      end = totalPage
      start = Math.max(1, end - maxVisible + 1)
    }

    const pages = []
    for (let i = start; i <= end; i++) {
      pages.push(i)
    }

    return pages
  }

  const pages = getPages()

  return (
    <div className="flex justify-center items-center gap-2 mt-8 flex-wrap">
      
      {/* Prev */}
      <button
        onClick={() => setPage(page - 1)}
        disabled={page === 1}
        className="px-3 py-1 rounded-lg bg-gray-200 disabled:opacity-50"
      >
        Prev
      </button>

      {/* First page (optional) */}
      {pages[0] > 1 && (
        <>
          <button
            onClick={() => setPage(1)}
            className="px-3 py-1 rounded-lg bg-gray-200"
          >
            1
          </button>
          <span className="px-2">...</span>
        </>
      )}

      {/* Pages */}
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => setPage(p)}
          className={`px-3 py-1 rounded-lg ${
            page === p ? "bg-indigo-500 text-white" : "bg-gray-200"
          }`}
        >
          {p}
        </button>
      ))}

      {/* Last page (optional) */}
      {pages[pages.length - 1] < totalPage && (
        <>
          <span className="px-2">...</span>
          <button
            onClick={() => setPage(totalPage)}
            className="px-3 py-1 rounded-lg bg-gray-200"
          >
            {totalPage}
          </button>
        </>
      )}

      {/* Next */}
      <button
        onClick={() => setPage(page + 1)}
        disabled={page === totalPage}
        className="px-3 py-1 rounded-lg bg-gray-200 disabled:opacity-50"
      >
        Next
      </button>
    </div>
  )
}

export default Pagination