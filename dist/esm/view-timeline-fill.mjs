export const name="view-timeline-fill";
export const id="dl_b262290dae0e3692b311";
export const url=new URL("../icons/ui/layout-panels/view-timeline/view-timeline-fill.svg?v=b5586ee69029f7980628fd2a8c6627e5c60ba957365089de647b5387c76b3eb1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
