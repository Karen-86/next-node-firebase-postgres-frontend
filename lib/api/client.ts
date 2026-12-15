import axios from "axios";
import { getAuth } from "firebase/auth"
import type { InternalAxiosRequestConfig, AxiosInstance, AxiosRequestConfig } from "axios";

export const auth = {
  currentUser: null,
};

const apiURL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export const urls = {
  apiURL: apiURL,
};

type CreateHeadersOptions = {
  isFormData?: boolean;
};

export const createHeaders = ({ isFormData = false }: CreateHeadersOptions = {}): Record<string, string> => {
  const headers: Record<string, string> = {};
  if (!isFormData) {
    headers["Content-Type"] = "application/json";
  }

  return headers;
};

// firebase connection
export const requestMiddleware = async (config: InternalAxiosRequestConfig): Promise<InternalAxiosRequestConfig> => {
  const auth = getAuth()
  const user = auth.currentUser

  if (user) {
    // ALWAYS fresh (Firebase auto-refreshes)
    const token = await user.getIdToken()
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
}

const api = axios.create({
  baseURL: urls.apiURL,
  withCredentials: true,
});

api.interceptors.request.use(requestMiddleware);

type RequestOptions = {
  customApi?: AxiosInstance;
  url: string;
  method?: AxiosRequestConfig["method"];
  headers?: AxiosRequestConfig["headers"];
  body?: Record<string, any>;
};

export default async function request(options: RequestOptions) {
  const { customApi = null, url, method = "GET", headers = {}, body = null } = options;

  try {
    const response = await (customApi || api)({
      url,
      method,
      headers,
      ...(body && { data: body }),
    });

    return { ...response.data, status: response.status };
  } catch (err:any) {
    // Server responded (4xx / 5xx)
    if (err.response) {
      console.log("server response: ", err.response.data);

      return { ...err.response.data, status: err.response.status };
    }

    // Request sent but no response (network / timeout / CORS)
    if (err.request) {
      console.log("no response: ", err);
      alert(err.message || "Network Error");
      const res = { success: false, status: 0, message: err.message || "Network Error" };
      return res;
    }

    // Request setup error
    console.log("request setup error: ", err);
    alert(err.message || "Network Error");
    const res = { success: false, status: 0, message: err.message || "Network Error" };
    return res;
  }
}






// old JS version
// import axios from "axios"
// import { getAuth } from "firebase/auth"

// export const auth = {
//   currentUser: null,
// }

// const apiURL  = process.env.NEXT_PUBLIC_API_URL  || "http://localhost:8000/api/v1"

// export const urls = {
//   apiURL: apiURL 
// }

// export const createHeaders = ({ isFormData = false } = {}) => {
//   const headers = {}
//   if (!isFormData) {
//     headers["Content-Type"] = "application/json"
//   }

//   return headers
// }

// export const requestMiddleware = async (config) => {
//   const auth = getAuth()
//   const user = auth.currentUser

//   if (user) {
//     // ALWAYS fresh (Firebase auto-refreshes)
//     const token = await user.getIdToken()
//     config.headers.Authorization = `Bearer ${token}`
//   }
//   return config
// }

// const api = axios.create({
//   baseURL: urls.apiURL,
//   withCredentials: true,
// })

// api.interceptors.request.use(requestMiddleware)

// export default async function request(options) {
//   const { customApi = null, url, method = "GET", headers = {}, body = null } = options

//   try {
//     const response = await (customApi || api)({
//       url,
//       method,
//       headers,
//       ...(body && { data: body }),
//     })

//     return {...response.data, status: response.status}
//   } catch (err) {
//     // Server responded (4xx / 5xx)
//     if (err.response) {
//       console.log("server response: ", err.response.data)

//       return {...err.response.data, status: err.response.status}
//     }

//     // Request sent but no response (network / timeout / CORS)
//     if (err.request) {
//       console.log("no response: ", err)
//       alert(err.message || "Network Error")
//       const res = { success: false, status: 0, message: err.message || "Network Error" }
//       return res
//     }

//     // Request setup error
//     console.log("request setup error: ", err)
//     alert(err.message || "Network Error")
//     const res = { success: false, status: 0, message: err.message || "Network Error" }
//     return res
//   }
// }
