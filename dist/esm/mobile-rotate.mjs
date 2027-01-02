export const name="mobile-rotate";
export const id="dl_8798999eb00653ebc9c4";
export const url=new URL("../icons/mobile/phone/mobile-rotate/mobile-rotate.svg?v=343c23da1d5f77001c3ba5dbb2af276d72967480468188f0ce0b1d0c0ab0634f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
