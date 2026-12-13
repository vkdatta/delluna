export const name="number-square-four-duotone";
export const id="dl_6895ddd064d341ffa193";
export const url=new URL("../icons/math/numbers/number-square-four/number-square-four-duotone.svg?v=84e35b930b2957b451387f95f9df6e1619a366b9db69e4d33ef79913fc3baedb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
