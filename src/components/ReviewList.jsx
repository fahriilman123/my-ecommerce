import ReviewCard from "./ReviewCard"

const ReviewList = ({ reviews }) => {
  if (!reviews || reviews.length === 0) {
    return <p className="text-gray-500">No reviews yet</p>
  }

  return (
    <div className="mt-10">
      <h2 className="text-xl font-bold mb-4">Customer Reviews</h2>

      <div className="grid md:grid-cols-2 gap-4">
        {reviews.map((review, i) => (
          <ReviewCard key={i} review={review} />
        ))}
      </div>
    </div>
  )
}

export default ReviewList