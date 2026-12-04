export interface ILoginForm {
  email: string
  password: string
}

export interface ILoginResponse {
  accessToken: string
  refreshToken: string
  tokenType: "Bearer"
  expiresIn: number
  user: IAuthUser
}

export interface IRefreshRequest {
  refreshToken: string
}

export interface IAuthUser {
  id: string
  email: string
  fullName: string
  role: string
}
