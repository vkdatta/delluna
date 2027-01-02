export const name="donut-small";
export const id="dl_f46ca0face43bb409bcc";
export const url=new URL("../icons/data-charts/charts/donut-small/donut-small.svg?v=03305e15ce29d91ad20228e2f87bf70069ec9b60ed73874408c88d326f6a4d03",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
