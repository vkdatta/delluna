export const name="problem";
export const id="dl_4e83941fe3b38c45df56";
export const url=new URL("../icons/ui/status-alerts/problem/problem.svg?v=91ae016700bf11d7d749750f1d7bc42ebbe105207a44ea9c1f6a4e84beb657ba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
