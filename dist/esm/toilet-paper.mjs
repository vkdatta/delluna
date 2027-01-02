export const name="toilet-paper";
export const id="dl_d0cd8d39881c32124416";
export const url=new URL("../icons/smart-home/appliances-kitchen/toilet-paper/toilet-paper.svg?v=420720b4c6d8a1ce468b0ad92f310706bb78968677de635b0e3bea339c2516b1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
