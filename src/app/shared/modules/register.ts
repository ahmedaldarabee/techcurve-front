export interface IRegister {
  email: string
  password: string
  userName: string
  displayName: string
}

export interface IForgetPassword {
  Email:string;
}

export class ResetPasswordData {
  email!: string;
  password!: string;
  token!: string;
}

export interface IResetPasswordPayload {
  email: string;
  password: string;
  token: string;
}

