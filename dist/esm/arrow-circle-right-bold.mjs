export const name="arrow-circle-right-bold";
export const id="dl_44bd886c09f64f21b83a";
export const url=new URL("../icons/arrows/in-circle-square/arrow-circle-right/arrow-circle-right-bold.svg?v=c09b2d1a5e70cb7590ed4c99c359da66b5dc3653c6c65d32d9304d92819909a0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
