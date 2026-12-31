export const name="chart-bar-stacked";
export const id="dl_880a4353236d4d28b273";
export const url=new URL("../icons/data-charts/charts/chart-bar-stacked/chart-bar-stacked.svg?v=b47064d0a549df307499446f8cd7fc75d76f58dc3df0ba166c39001e234892cf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
