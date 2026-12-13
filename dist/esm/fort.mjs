export const name="fort";
export const id="dl_87a69b17db5ec5a2764f";
export const url=new URL("../icons/maps-places/buildings/fort/fort.svg?v=2af6ec22ddd67befd16eba30745c718b9557a4bf78067ac5cd143421c8650a4c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
