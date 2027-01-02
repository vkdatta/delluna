export const name="log-fill";
export const id="dl_3178847851fb4147abe3";
export const url=new URL("../icons/development/code/log/log-fill.svg?v=d89f92dd4cfe381c6ef9718bcc25ee3186a2e73b30c9de5857ca52da138010d3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
