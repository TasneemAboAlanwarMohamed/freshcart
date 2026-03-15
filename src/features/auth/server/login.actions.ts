'use server';


import axios, { AxiosError, AxiosRequestConfig } from "axios";
import { loginFormValues, loginSchema } from "../schemas/login.schema";
import { success } from "zod";

export default async function loginActions(values:loginFormValues){

    
    const validationsResult =loginSchema.safeParse(values);

    if(!validationsResult.success){

        const errors:Record<string, string> = {};

        validationsResult.error.issues.forEach((issue) => {

            const key = issue.path[0] as string;
            const message = issue.message;
            
            if(!errors[key]){
                errors[key] = message;
            }
        })







        return{
            success: false,
            message: 'Validation failed',
            errors
        }
    }

    try {
        const {rememberMe, ...redquestData} = values;
        const options:AxiosRequestConfig = {
            url: 'https://ecommerce.routemisr.com/api/v1/auth/signin',
            method: 'POST',
            data: redquestData
        }

        const {data} = await axios.request(options);

        if(data.message === 'success'){
            return {
                success: true,
                message: 'You logged in successfully',
                data
            }
        }
        return{
            success: false,
            message: 'Login failed',
        }

    } catch (error) {
        if(error instanceof AxiosError){
            const errorMessage = error.response?.data.message;
            if(errorMessage === 'Incorrect email or password'){
                return{
                    success: false,
                    message: 'Incorrect email or password',
                    errors: {
                        password: 'Incorrect email or password'
                    }
                }
        }
    }
    }}