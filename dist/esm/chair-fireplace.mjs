export const name="chair-fireplace";
export const id="dl_5febc23043e0b2d6f28f";
export const url=new URL("../icons/smart-home/doors-windows-furniture/chair-fireplace/chair-fireplace.svg?v=b71799eddd7e8f453a0d2cebaaa5e7edfc3399402e398b33335cd00dc301015f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
