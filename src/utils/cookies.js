// export const setAccessTokenCookie = (res, token) => {
//   res.cookie("AccessToken", token, {
//     httpOnly: true,
//     secure: false,
//     sameSite: "lax",
//     // path: "/",
//     // /api/v1/auth/login
//     // /me

//     // /dashboard
//     // /menu
//     maxAge:  7 * 24 * 60 * 60 * 1000,
//     //  maxAge: 60 * 1000, 
//   });
// };


export const setAccessTokenCookie = (res, token) => {
  const isProd = process.env.NODE_ENV === "production";

  res.cookie("AccessToken", token, {
    httpOnly: true,
    secure: isProd,        // MUST be true in production
    sameSite: isProd ? "none" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};


export const setRefreshTokenCookie = (res, token) => {
  const isProd = process.env.NODE_ENV === "production";

  res.cookie("RefreshToken", token, {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    path: "/",
    maxAge: 30 * 24 * 60 * 60 * 1000,
  });
};

export const clearAuthCookies = (res) => {
  const isProd = process.env.NODE_ENV === "production";

  res.clearCookie("AccessToken", {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    path: "/",
  });

  res.clearCookie("RefreshToken", {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    path: "/",
  });
};