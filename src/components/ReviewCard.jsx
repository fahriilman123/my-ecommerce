const ReviewCard = ({ review }) => {
  return (
    <div className="bg-white shadow rounded-xl p-4">

      {/* NAME */}
      <h4 className="font-semibold">{review.reviewerName}</h4>

      {/* RATING */}
      <div className="text-yellow-400 text-sm">
        {"⭐".repeat(Math.round(review.rating))}
      </div>

      {/* COMMENT */}
      <p className="text-gray-600 text-sm mt-2">
        {review.comment}
      </p>

      {/* DATE */}
      <p className="text-xs text-gray-400 mt-2">
        {new Date(review.date).toLocaleDateString()}
      </p>

    </div>
  )
}

export default ReviewCard