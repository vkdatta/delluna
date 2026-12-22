export const name="widget-medium";
export const id="dl_7ea1d16a8f19572d8e88";
export const url=new URL("../icons/mobile/apps/widget-medium/widget-medium.svg?v=a0705fcad39dc51b6647d543d1f2e957c433f20ffbedb4f57650af662d06701f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
