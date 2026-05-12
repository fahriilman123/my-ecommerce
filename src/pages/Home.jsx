import { useState } from "react"
import useProducts from "../hooks/useProducts"
import ProductCard from "../components/ProductCard"
import Pagination from "../components/Pagination"
import ProductSkeleton from "../components/ProductSkeleton"
import { useEffect } from "react"
import useMe from "../hooks/useMe"

const Home = ({category, search}) => {
  const [page, setPage] = useState(1)
  const { data: user, isLoading: isUserLoading } = useMe()

  const limit = 10
  const skip = (page - 1) * limit

  const { data, isLoading, isError } = useProducts(limit, skip, category, search)

  const totalPage = data ? Math.ceil(data.total / limit) : 0
  useEffect(()=>{
    setPage(1)
  },[category, search])

  return (
    <div className = "max-w-6xl mx-auto px-4 py-6">
        <h1 className = "text-2xl font-bold mb-6 capitalize">{category ? category : "All Products"}</h1>

        {/* product card */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">

        {isLoading?
            Array.from({length: 8}).map((_, i) => (
                <ProductSkeleton key={i}/>
            )) 
            
            : 
            data?.products?.map((item) => (
                <ProductCard key={item.id} product={item} user={user} isUserLoading={isUserLoading}/>
            ))
        }
            
        </div>           

        {/* pagination */}
        {!isLoading && (
                <Pagination 
                    page={page}
                    totalPage={totalPage}
                    setPage={setPage}
                />
            )
        }
    </div>
  )
}

export default Home