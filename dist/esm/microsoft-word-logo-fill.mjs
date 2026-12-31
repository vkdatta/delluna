export const name="microsoft-word-logo-fill";
export const id="dl_c7483667eb4f45c8b7ec";
export const url=new URL("../icons/brands/logos/microsoft-word-logo/microsoft-word-logo-fill.svg?v=f4f03a285aa0ed674a5ac654b2a0cad44a2292fd0607f74816d09a6b2f05b5d8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
