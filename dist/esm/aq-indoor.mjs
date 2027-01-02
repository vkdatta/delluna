export const name="aq-indoor";
export const id="dl_1dda837fdc3a716cd242";
export const url=new URL("../icons/nature/weather/aq-indoor/aq-indoor.svg?v=ec59644f0823bc39ebd1aa2d8ddca46d58f955cc32dffd3f1288a93abb04254d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
