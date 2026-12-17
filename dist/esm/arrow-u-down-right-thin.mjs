export const name="arrow-u-down-right-thin";
export const id="dl_f4896bf3a24c4351a42c";
export const url=new URL("../icons/arrows/straight/arrow-u-down-right/arrow-u-down-right-thin.svg?v=704b4e5af707b6e2388798f85e17325974adcc2fca3bf081162aedb06cdf2405",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
