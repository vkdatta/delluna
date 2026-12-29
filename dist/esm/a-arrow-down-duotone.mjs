export const name="a-arrow-down-duotone";
export const id="dl_b2d39ef077bc4124beed";
export const url=new URL("../icons/arrows/straight/a-arrow-down/a-arrow-down-duotone.svg?v=dd9d2c9db17a99d78f563c36d66cc4d234b41e2e68c1929ec4a44b84df5540d9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
