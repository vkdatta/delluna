export const name="mobile-rotate-fill";
export const id="dl_c24bcaa3c82b3d546e56";
export const url=new URL("../icons/mobile/phone/mobile-rotate/mobile-rotate-fill.svg?v=a7da545f5c1904e10eea80421cff261b16fe6d389b61772036fe7209e1955ec7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
