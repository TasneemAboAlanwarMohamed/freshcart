import { faStar as solidStar, faStarHalfStroke } from "@fortawesome/free-solid-svg-icons";
import { faStar as regularStar } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Ratings({rating} : {rating:number}) {

    function getStarIcon(position:number){
        if(rating >= position){
            return solidStar;
        }
        else if(rating >= position - 0.5){
            return faStarHalfStroke;
        }
        else{
            return regularStar;
        }
    }

  return <>
         <div className="stars">
            
           {
            [1, 2, 3, 4, 5].map((position) => <FontAwesomeIcon icon={getStarIcon(position)}/>)
           }
         </div>
  </>
}
