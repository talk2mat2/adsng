export const serviceLiks = {
  login: '/user/auth/login',
  sendQuoteRequest: '/quote-request/user/quote-requests',
  signup: '/user/auth/register',
  // getBuscategories: '/generic/categories',
  getBuscategories: '/quote-request/generic/categories',
  getBusTypes: '/generic/business-types',
  createBusiness: '/user/businesses',
  getState: '/generic/states',
  googleLogin:
    '/user/auth/social/google?callbackUrl=https://hllo.com&code=4%2F0AQlEd8yKnu19u1x3yp9zeP-EgV83HxkcCen8jDjbHMZNsyKBaiUSX8c4ZiqjTysJsLTv4A&scope=email+profile+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+openid+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.profile&authuser=0&prompt=none',
  changePassword: '/user/update-password',
  getSubs: '/quote-request/generic/subscription-plans',
  contactUs: '/generic/contact-us',
};
