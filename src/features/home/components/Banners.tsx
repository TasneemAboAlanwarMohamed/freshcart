

import { faArrowRotateLeft, faHeadset, faShieldHalved, faTruck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Banners() {

    const features = [{
        icon: faTruck ,
        title: 'Free Shipping',
        description: 'On orders over 500 EGP',
        
    },
    {
        icon: faArrowRotateLeft  ,
        title: 'Easy Returns',
        description: '14-day return policy',
       
    },
    {
        icon: faShieldHalved ,
        title: 'Secure Payment',
        description: '100% secure checkout',
     
    },
      
    {
        icon: faHeadset  ,
        title: '24/7 Support',
        description: 'Contact us anytime',
       
    }
]

  return <>
     <section className="bg-primary-50 border-y border-primary-100">
        <div className="container mx-auto px-4 py-4">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((feature) => (
                      <div className="flex items-center gap-4 p-4  ">
                    
                    <div className={`text-lg text-primary-600 bg-primary-100 size-12 flex items-center justify-center rounded-xl`}>
                        <FontAwesomeIcon icon={feature.icon}  />
                    </div>

                    <div className="content">
                         <h3 className="text-gray-800 font-semibold text-sm">{feature.title}</h3>  
                         <p className="text-gray-500 text-xs">{feature.description}</p> 
                    </div>
                </div>
                ))}
              

            </div>
        </div>
     </section>
  </>
}