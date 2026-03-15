import type { NextConfig } from "next";

const nextConfig: NextConfig = {

  images:{
    remotePatterns: [
      // new URL('https://ecommerce.routemisr.com/*/**') 

      {
        hostname: 'ecommerce.routemisr.com',
        protocol: 'https',
        pathname: '/*/**'
      }
    ]
  },

  async redirects(){
    return[
      {
        source : '/allOrders',
        destination: '/orders',
        permanent: true
      }
    ]
  }
};

export default nextConfig;
