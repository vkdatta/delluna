export const name="google-logo-bold";
export const id="dl_4d3b0e34e72a41f28e32";
export const url=new URL("../icons/brands/logos/google-logo/google-logo-bold.svg?v=ab058a6106e5758373c292c20150d3a832cb7b6074194eff8d4a42ddc324ab5c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
