export const name="do_not_touch-fill";
export const id="dl_f060faf2155e03b7a274";
export const url=new URL("../icons/ui/status-alerts/do_not_touch/do_not_touch-fill.svg?v=5e2242639bb9f17ec2ae2a934c86e119287d8cdf7fbf1267c874173e664249be",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
