import ProductDetailsTabs from "../components/productDetails/ProductDetailsTabs";
import ProductInfo from "../components/productDetails/ProductInfo";
import RelatedProducts from "../components/productDetails/RelatedProducts";
import { getProductById } from "../server/products.action"


export default async function ProductDetailsScreen({productId}:{productId:string}) {

    const response =  await getProductById({id:productId}); ;
  return<>

       <ProductInfo product={response.data}/>
       <ProductDetailsTabs/>
       <RelatedProducts/>

  </>
}
