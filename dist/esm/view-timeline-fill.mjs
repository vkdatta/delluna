export const name="view-timeline-fill";
export const id="dl_b262290dae0e3692b311";
export const url=new URL("../icons/ui/layout-panels/view-timeline/view-timeline-fill.svg?v=6b65e6ccfccba68bad9b05cd6da1d8dd52f1978b5596796da6cacd7780c48fa0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
