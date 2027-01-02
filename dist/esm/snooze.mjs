export const name="snooze";
export const id="dl_2924ab1a78c511a17edf";
export const url=new URL("../icons/ui/status-alerts/snooze/snooze.svg?v=10ce43c8c618148d0160c2e6ec7fd4c61edf59bc24aa471324127a9997da7168",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
