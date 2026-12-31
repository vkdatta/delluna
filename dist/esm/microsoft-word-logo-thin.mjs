export const name="microsoft-word-logo-thin";
export const id="dl_0ce2c473ba6a4deab6a5";
export const url=new URL("../icons/brands/logos/microsoft-word-logo/microsoft-word-logo-thin.svg?v=6bf34add833b475bd52753ebffe7650a3c5bc1d038781f878b20560b8a205e03",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
