export const name="flashlight";
export const id="dl_bda7add5ad344c37b506";
export const url=new URL("../icons/smart-home/lighting/flashlight/flashlight.svg?v=b5e308ae4be8c29410e4431e991a5ac69cd2a3c22f59773e9a11179cf6812f9b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
