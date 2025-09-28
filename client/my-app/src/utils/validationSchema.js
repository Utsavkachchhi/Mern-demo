import * as Yup from 'yup';


const loginSchema = Yup.object().shape({
    email : Yup.string().email('Please enter a valid email address').required('Email is required').trim(),
    password : Yup.string().required('Password is required')
 });


 const signupSchema = Yup.object().shape({
    name : Yup.string().required('Name is required').min(2, 'Name must be at least 2 characters long')
    .max(50, 'Name must not exceed 50 characters')
    .trim(),
    email: Yup
    .string()
    .required('Email is required')
    .email('Please enter a valid email address')
    .trim(),
    password: Yup
    .string()
    .required('Password is required')
    .min(6, 'Password must be at least 8 characters long')
    .max(50, 'Password must not exceed 50 characters')
    .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
      'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
    ),
  confirmPassword: Yup
    .string()
    .required('Please confirm your password')
    .oneOf([Yup.ref('password')], 'Passwords must match')
});

 export {loginSchema,signupSchema}