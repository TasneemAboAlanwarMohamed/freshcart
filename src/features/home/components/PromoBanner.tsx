import { faArrowRotateLeft, faHeadset, faShieldHalved, faTruck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function PromoBanner() {

    const features = [{
        icon: faTruck ,
        title: 'Free Shipping',
        description: 'On orders over 500 EGP',
        color: 'text-blue-500',
        bgColor: 'bg-blue-50 '
    },
    {
        icon: faShieldHalved ,
        title: 'Secure Payment',
        description: '100% secure transactions',
        color: 'text-primary-500',
        bgColor: 'bg-primary-50 '
    },
      {
        icon: faArrowRotateLeft  ,
        title: 'Easy Returns',
        description: '14-day return policy',
        color: 'text-orange-500',
        bgColor: 'bg-orange-50 '
    },
    {
        icon: faHeadset  ,
        title: '24/7 Support',
        description: 'Dedicated support team',
        color: 'text-purple-500',
        bgColor: 'bg-purple-50 '
    }
]

  return <>
     <section className="py-8 bg-gray-50">
        <div className="container mx-auto">
            <div className="grid grig-cols-2 md:grid-cols-4 gap-4">
                {features.map((feature) => (
                      <div className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all">
                    
                    <div className={` ${feature.color} ${feature.bgColor} text-lg size-12 flex items-center justify-center rounded-full`}>
                        <FontAwesomeIcon icon={feature.icon}  />
                    </div>

                    <div className="content">
                         <h3 className="text-gray-800 font-semibold text-sm">{feature.title}</h3>  
                         <p className="text-gray-500 text-sm">{feature.description}</p> 
                    </div>
                </div>
                ))}
              

            </div>
        </div>
     </section>
  </>
}