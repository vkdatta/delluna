export const name="arrow-u-left-up";
export const id="dl_74f0315fb02747c89ba6";
export const url=new URL("../icons/arrows/straight/arrow-u-left-up/arrow-u-left-up.svg?v=f73ab7ec5c1be8b4c0fd899de91115a6e603b56237eaa2f446afd94eac621bcf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
