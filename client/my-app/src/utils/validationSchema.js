import * as Yup from 'yup';


const loginSchema = Yup.object().shape({
    email : Yup.string().email('Invalid email').required('Email is required'),
    password : Yup.string().required('Password is required')
 });


 const signupSchema = Yup.object().shape({
    name : Yup.string().required('Name is required'),
    email : Yup.string().email('Invalid email').required('Email is required'),
    password: Yup.string().min(6,'Password must be 6 characters').required('Password is required'),
 });

 export {loginSchema,signupSchema}