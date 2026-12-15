/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from "axios"
import createAuthRefreshInterceptor from "axios-auth-refresh"
import { BASE_URL } from "../utils/base-url"
import { PATH } from "@/constant/path"
import { ACCESS_TOKEN, REFRESH_TOKEN } from "@/constant"
import { END_POINT } from "@/constant/end-point"
import { clearAllCookies, getCookie, setCookie } from "@/utils"

const normalizedBaseUrl = (BASE_URL ?? "").replace(/\/+$/, "")

// Create an Axios instance with base URL and default headers
const axiosInstance = axios.create({
  baseURL: normalizedBaseUrl,
  headers: {
    accept: "application/json",
  },
})

// Add a request interceptor to attach the access token to every request
axiosInstance.interceptors.request.use(
  function (config) {
    const accessToken = getCookie(ACCESS_TOKEN)

    if (accessToken && accessToken !== "undefined" && accessToken !== "null") {
      config.headers.Authorization = `Bearer ${accessToken}`
    }

    return config
  },
  function (error) {
    return Promise.reject(error)
  }
)

/**
 * Logic to handle token refresh when access token expires
 * @param failedRequest - The original request that failed due to 401
 */
const refreshTokenLogic = async (failedRequest: any) => {
  const refreshToken = getCookie(REFRESH_TOKEN)

  // If refresh token is missing, clear cookies and redirect to login
  if (!refreshToken || refreshToken === "undefined" || refreshToken === "null") {
    clearAllCookies()
    window.location.href = PATH.auth.login
    return Promise.reject("Refresh token missing")
  }

  try {
    // Call refresh token endpoint
    const res = await axios.post(
      `${normalizedBaseUrl}${END_POINT.AUTH.REFRESH_TOKEN}`,
      {
        refreshToken,
      }
    )

    const payload = res.data?.data ?? res.data ?? {}
    const newAccessToken: string | undefined =
      payload.accessToken ?? payload.access
    const newRefreshToken: string | undefined = payload.refreshToken

    if (!newAccessToken) {
      throw new Error("Access token missing in refresh response")
    }

    // Update access token (and refresh token if rotated) in cookies
    setCookie({
      cookieName: ACCESS_TOKEN,
      value: newAccessToken,
    })

    if (newRefreshToken) {
      setCookie({
        cookieName: REFRESH_TOKEN,
        value: newRefreshToken,
      })
    }

    // Retry the failed request with new token
    failedRequest.response.config.headers.Authorization = `Bearer ${newAccessToken}`

    return Promise.resolve()
  } catch (error) {
    // If refresh fails, clear cookies and redirect to login
    clearAllCookies()
    window.location.href = PATH.auth.login
    return Promise.reject(error)
  }
}

// Add interceptor to automatically handle 401 responses and refresh token
createAuthRefreshInterceptor(axiosInstance, refreshTokenLogic, {
  shouldRefresh: (error: any) => {
    return (
      error?.response?.status === 401 &&
      !error.config?.__isRetryRequest &&
      !error.config?.url?.includes(END_POINT.AUTH.REFRESH_TOKEN)
    )
  },
})

export default axiosInstance
