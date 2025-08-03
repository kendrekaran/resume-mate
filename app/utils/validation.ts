import * as yup from 'yup';

export const userDetailsSchema = yup.object({
  name: yup.string().required('Name is required'),
  email: yup
    .string()
    .email('Please enter a valid email')
    .required('Email is required'),
  phone: yup
    .string()
    .min(10, 'Phone number must be at least 10 digits')
    .matches(/^\d+$/, 'Phone number must contain only digits')
    .required('Phone number is required'),
  position: yup.string().required('Position is required'),
  description: yup.string().required('Description is required'),
});
