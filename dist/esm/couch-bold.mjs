export const name="couch-bold";
export const id="dl_cc49c55d3cef4b0aa6da";
export const url=new URL("../icons/smart-home/doors-windows-furniture/couch/couch-bold.svg?v=e962cfc4b6d53ea9a0afb67ea7b9b3d7790883e5ac6e7aadb902e87cc9ffc573",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
