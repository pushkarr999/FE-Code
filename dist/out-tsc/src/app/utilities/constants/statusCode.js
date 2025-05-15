//? Information responses
export const CONTINUE = 100;
export const SWITCHING_PROTOCOL = 101;
export const EARLY_HINTS = 103;
//* Successful responses
export const SUCCESSFUL = 200;
export const CREATED = 201;
export const ACCEPTED = 202;
// 203 NON-AUTHORITATIVE INFORMATION
export const NO_CONTENT = 204;
export const RESET_CONTENT = 205;
export const PARTIAL_CONTENT = 206;
export const MULTI_STATUS = 207;
//? Redirection messages
export const MULTIPLE_CHOICES = 300;
export const MOVED_PERMANENTLY = 301;
export const FOUND = 302;
export const SEE_OTHER = 303;
export const NOT_MODIFIED = 304;
export const TEMPORARY_REDIRECT = 307;
export const PERMANENT_REDIRECT = 308;
//! Client error responses
export const BAD_REQUEST = 400;
export const UNAUTHORIZED = 401;
export const PAYMENT_REQUIRED = 402;
export const FORBIDDEN = 403;
export const NOT_FOUND = 404;
export const NOT_ALLOWED = 405;
export const NOT_ACCEPTABLE = 406;
// 407 Proxy Authentication Required
export const REQUEST_TIMEOUT = 408;
export const DUPLICATE = 409;
export const GONE = 410;
// 412 Precondition Failed
export const TOO_MANY_REQUESTS = 429;
//! Server error responses
export const INTERNAL_SERVER_ERROR = 500;
export const BAD_GATEWAY = 502;
export const SERVICE_UNAVAILABLE = 503;
export const GATEWAY_TIMEOUT = 504;
//# sourceMappingURL=statusCode.js.map