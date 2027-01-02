export const name="door-open-fill";
export const id="dl_104e8efefd0a41418cb0";
export const url=new URL("../icons/smart-home/doors-windows-furniture/door-open/door-open-fill.svg?v=b28f92ad735a56a9abaccd9060f66e4b6b3aa82412d84fd9ef0cd047c49a6593",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
