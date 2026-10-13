import localFont from "next/font/local";

export { GeistSans } from "geist/font/sans";
export { GeistMono } from "geist/font/mono";

export const callingCode = localFont({
  variable: "--font-calling-code",
  src: "./calling-code.woff2",
});
