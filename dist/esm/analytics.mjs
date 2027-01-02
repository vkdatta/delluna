export const name="analytics";
export const id="dl_74aec31a3b06b8cda9c7";
export const url=new URL("../icons/data-charts/charts/analytics/analytics.svg?v=40f8c2ed69c670dfb3e7d14d957dafa0a2fa573bfa1836f2ad3eeebaff221488",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
