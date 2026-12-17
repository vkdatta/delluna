export const name="bell-simple-fill";
export const id="dl_79a41b0849204e569fd2";
export const url=new URL("../icons/ui/status-alerts/bell-simple/bell-simple-fill.svg?v=e612600c2192e72b752dfadc9eaf6f371b2014c977f9e3b11a8af82e3abe160d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
