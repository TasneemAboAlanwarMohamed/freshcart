import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { getAllCategories } from "../../categories/server/categories.action";
import Link from "next/link";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";

export default async function OurCategories() {
  const response = await getAllCategories();

  return (
    <>
      <section className="py-8">
        <div className="container mx-auto">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="w-1.5 h-8 bg-linear-to-b from-emerald-500 to-emerald-700 rounded-full "></div>
              <h2 className="text-3xl font-bold">
                Shop By <span className="text-primary-600">Category</span>
              </h2>
            </div>

            <Link
              href={"/categories"}
              className="text-primary-600 space-x-2 hover:text-primary-700 transition-colors duration-200"
            >
              <span className="">View All Categories</span>
              <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </div>

          <div className=" grid grid-cols-2 md:grig-cols-3 lg:grid-cols-6 gap-4 py-8">
            {response.data.map((category) => (
              <Link
              className="bg-white rounded-lg p-4 text-center shadow-sm hover:shadow-md transition-shadow duration-200 group cursor-pointer  " 
              href={`$/categories/${category._id}`}
              key={`${category._id}`}>
                <div className=" h-20 w-20 overflow-hidden bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-primary-200 transition ">
                  <Image
                    width={300}
                    height={300}
                    src={`${category.image}`}
                    className="w-full h-full rounded-full object-cover cursor-pointer"
                    alt={`${category.name}`}
                  />
                  </div>
                  <h3 className="font-medium">{`${category.name}`}</h3>
                
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
