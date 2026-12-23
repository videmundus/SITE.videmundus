export interface ApiExceptionDetail {
  message?: string;
  Message?: string;
  details?: string;
  Details?: string;
}

export interface HttpDefaultApiResponse<T = unknown> {
  isSuccess?: boolean;
  IsSuccess?: boolean;
  message?: string | null;
  Message?: string | null;
  dto?: T | null;
  DTO?: T | null;
  data?: T | null;
  Data?: T | null;
  exception?: ApiExceptionDetail | null;
  Exception?: ApiExceptionDetail | null;
  token?: string | null;
  Token?: string | null;
  responseToken?: string | null;
  ResponseToken?: string | null;
}


// --- LOGIN ---
export interface LoginRequestDTO {
  Email: string;
  Password: string;
}

export interface LoginResponseDTO {
  email: string;
  companyCode?: string;
  applicationCode?: string;
  token?: string;
  Token?: string;
  isEmailNotConfirmed?: boolean;
  IsEmailNotConfirmed?: boolean;
}


// --- FORGOT PASSWORD ---
export interface ForgotPasswordRequestDTO {
  Email: string;
  ApplicationCode: string; // Preenchido no backend; enviado vazio para satisfazer [Required] se necessário
  CompanyCode: string;
  RedirectBaseUrl: string;
}

export interface ForgotPasswordResponseDTO {
  message?: string;
  Message?: string;
  isSuccess?: boolean;
  IsSuccess?: boolean;
  errors?: string[];
  Errors?: string[];
}


// --- RESET PASSWORD ---
export interface ResetPasswordRequestDTO {
  Email: string;
  Token: string;
  NewPassword: string;
}

export interface ResetPasswordResponseDTO {
  message?: string;
  Message?: string;
  isSuccess?: boolean;
  IsSuccess?: boolean;
  errors?: string[];
  Errors?: string[];
}


// --- CONFIRM EMAIL (6 DIGITS) ---
export interface ConfirmSecurityCodeRequestDTO {
  Email: string;
  Code: string;
  ApplicationCode: string;
}

export interface ResendSecurityCodeRequestDTO {
  Email: string;
  ApplicationCode: string;
}


// --- CHANGE PASSWORD (AUTHENTICATED) ---
export interface ChangePasswordRequestDTO {
  CurrentPassword: string;
  NewPassword: string;
  ConfirmNewPassword: string;
}

export interface ChangePasswordResponseDTO {
  message?: string;
  Message?: string;
  isSuccess?: boolean;
  IsSuccess?: boolean;
  errors?: string[];
  Errors?: string[];
}
