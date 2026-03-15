import ProductDetailsScreen from "@/src/features/products/screens/Product-details.screen";

type productDetailsPageProps = {
  params : Promise <{id:string}>;
}

export default async function productDetailsPage({params}:productDetailsPageProps) {

  const {id} = await params ;

  return<>
      <ProductDetailsScreen productId = {id}/>
  </>
}
