'use server';


import axios, { AxiosRequestConfig } from "axios";
import { cookies } from "next/headers";
import { OrdersResponse } from "../types/orders.types";

export async function getUserOrders({id} : {id : string}): Promise<OrdersResponse> {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value || null ;

    if(!token){
        throw new Error('Authentication is required');
    }

    try {
        
        const options:AxiosRequestConfig = {
            url: `https://ecommerce.routemisr.com/api/v1/orders/user/${id}`,
            method: 'GET'
        }

        const {data} = await axios.request<OrdersResponse>(options);
        return data;

    } catch (error) {
        throw error ;
    }
}
