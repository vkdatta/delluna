export const name="chart-bar-horizontal-thin";
export const id="dl_4c46c98d9bd24d898510";
export const url=new URL("../icons/data-charts/charts/chart-bar-horizontal/chart-bar-horizontal-thin.svg?v=ac8752b259e2a45acc512d0d68f7c4648d254845679c02ba853cedd4cd0ba5f9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
