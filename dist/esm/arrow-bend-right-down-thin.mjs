export const name="arrow-bend-right-down-thin";
export const id="dl_0c42e27aafdd45c296d3";
export const url=new URL("../icons/arrows/straight/arrow-bend-right-down/arrow-bend-right-down-thin.svg?v=1e5c1c11a85c20083d631d4bcf0d1cff497769f3e28a8bf1dd217684238f64e0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
