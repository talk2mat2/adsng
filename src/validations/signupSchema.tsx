import moment from 'moment';
import * as Yup from 'yup';

export const signupSchema = Yup.object().shape({
  first_name: Yup.string().required('First name is required'),

  last_name: Yup.string().required('Last name is required'),

  email: Yup.string()
    .email('Enter a valid email')
    .required('Email is required'),

  phone: Yup.string()
    .matches(/^[0-9+\-\s()]+$/, 'Phone number must be valid')
    .min(11, 'Phone number must be at least 11 digits')
    .max(11, 'Phone number must not be greater than 11 digits')
    .required('Phone number is required'),

  password: Yup.string()
    .min(8, 'Password must be at least 8 characters')
    .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .matches(/\d/, 'Password must contain at least one number') // Ensure at least one number
    .required('Password is required'),

  password_confirmation: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Password confirmation is required'),

  callbackUrl: Yup.string()
    .url('Must be a valid URL')
    .required('Callback URL is required'),
});

export const LoginSchema = Yup.object().shape({
  email: Yup.string()
    .email('Enter a valid email')
    .required('Email is required'),

  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});
export const ForgotPassSchema = Yup.object().shape({
  email: Yup.string()
    .email('Enter a valid email')
    .required('Email is required'),
});

export const referSchema = Yup.object().shape({
  userName: Yup.string().required('User name is required'),
  bankName: Yup.string().required('Bank name is required'),
  accountName: Yup.string().required('Account name is required'),
  accountNumber: Yup.string()
    .min(10, 'Account number must be at least 10 characters')
    .max(10, 'Account number must be at most 10 characters')
    .required('Account number is required'),
});

export const step1Schema = Yup.object().shape({
  // email: Yup.string().email('Invalid email').required('Email is required'),
  // name: Yup.string().required('Name is required'),
  // phoneNumber: Yup.string()
  //   .matches(/^\d{10,15}$/, 'Enter a valid phone number')
  //   .required('Phone number is required'),
  // password: Yup.string().min(6, 'Min 6 characters').required('Password is required'),
  description: Yup.string().required('Description is required'),
});

export const step1aSchema = Yup.object().shape({
  // email: Yup.string().email('Invalid email').required('Email is required'),
  // name: Yup.string().required('Name is required'),
  // phoneNumber: Yup.string()
  //   .matches(/^\d{10,15}$/, 'Enter a valid phone number')
  //   .required('Phone number is required'),
  // password: Yup.string().min(6, 'Min 6 characters').required('Password is required'),
  description: Yup.string().required('Description is required'),
  category_id: Yup.string().required(' Category is required'),
  sub_categories_0: Yup.string().required('sub categories is required'),
});

// validations/step2Schema.ts

export const step2Schema = Yup.object().shape({
  date: Yup.string()
    .required('Date is required')
    .test('is-valid-date', 'Invalid date format', value =>
      moment(value, 'DD/MM/YYYY', true).isValid(),
    )
    .test('is-not-past-date', 'Date cannot be in the past', value => {
      if (!value) return false;
      const selectedDate = moment(value, 'DD/MM/YYYY');
      const today = moment().startOf('day');
      return selectedDate.isSameOrAfter(today);
    }),

  time: Yup.string()
    .required('Time is required')
    .test('is-valid-time', 'Invalid time format', value =>
      moment(value, 'h:mma', true).isValid(),
    )
    .test('is-not-past-time', 'Time cannot be in the past', function (value) {
      const { date } = this.parent;
      if (!value || !date) return false;

      const selectedDate = moment(date, 'DD/MM/YYYY');
      const selectedTime = moment(value, 'h:mma');

      // Combine date and time into a single datetime
      const selectedDateTime = selectedDate.clone().set({
        hour: selectedTime.hour(),
        minute: selectedTime.minute(),
        second: 0,
        millisecond: 0,
      });

      const now = moment();

      // If selected date is today, time must be in the future
      return selectedDateTime.isAfter(now);
    }),
});

// validations/step3Schema.ts

export const step3Schema = Yup.object().shape({
  budget: Yup.number()
    .typeError('Budget must be a number')
    // .required('Budget is required')
    .positive('Budget must be greater than zero'),
  // .min(1000, 'Budget must be at least ₦1,000')
  // .max(10000000, 'Budget must not exceed ₦10,000,000')
});
export const step4Schema = Yup.object().shape({
  location: Yup.string()
    .max(500, 'Location must be at most 500 characters')
    .required('Required'),
});
