export const REQUEST_USER_KEY = 'user';

export const AuthType = {
  Bearer: 'Bearer',
  None: 'None', // ko áp dụng core nào cả
  APIKey: 'ApiKey',
} as const;

export const UserStatus = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  BLOCKED: 'BLOCKED',
} as const;

// typeof AuthType: là lấy type của AuthType
// type AuthTypeType = 'local' | 'google' | 'facebook';
export type AuthTypeType = (typeof AuthType)[keyof typeof AuthType];
export const ConditionGuard = {
  And: ' And',
  Or: 'Or',
} as const;
export type ConditionGuardType = (typeof ConditionGuard)[keyof typeof ConditionGuard];

export const TypeOfVerificationCode = {
  REGISTER: 'REGISTER',
  FORGOT_PASSWORD: 'FORGOT_PASSWORD',
  LOGIN: 'LOGIN',
  DISABLE_2FA: 'DISABLE_2FA',
} as const;

export type TypeOfVerificationCodeType = (typeof TypeOfVerificationCode)[keyof typeof TypeOfVerificationCode];
