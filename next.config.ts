// next.config.js
import withMDX from "@next/mdx";

// Node 25 defines a global localStorage that has no working methods on the server,
// which crashes Next's dev server. Remove it so Next sees no localStorage, as before.
if (typeof globalThis.localStorage?.getItem !== "function") {
  Reflect.deleteProperty(globalThis, "localStorage");
}

const withMDXConfig = withMDX({
  extension: /\.mdx$/,
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
  // คุณสามารถใส่ config อื่นๆ ที่ต้องการได้ที่นี่
};

export default withMDXConfig(nextConfig);
