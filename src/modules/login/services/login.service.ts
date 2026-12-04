import { api } from "@/services/api";
import { AUTH_API } from "@/shared/constants/apis";
import type {
  ILoginForm,
  ILoginResponse,
  IRefreshRequest,
} from "../interfaces/login.interfaces";

export const login = async (
  credentials: ILoginForm,
): Promise<ILoginResponse> => {
  const { data } = await api.post<ILoginResponse>(AUTH_API.login, credentials);

  return data;
};

export const refresh = async (
  refreshToken: string,
): Promise<ILoginResponse> => {
  const body: IRefreshRequest = { refreshToken };
  const { data } = await api.post<ILoginResponse>(AUTH_API.refresh, body);

  return data;
};
