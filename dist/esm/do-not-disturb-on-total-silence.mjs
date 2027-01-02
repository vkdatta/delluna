export const name="do-not-disturb-on-total-silence";
export const id="dl_023772de239f992bc8af";
export const url=new URL("../icons/ui/status-alerts/do-not-disturb-on-total-silence/do-not-disturb-on-total-silence.svg?v=0c2f773e72b7dbf3810362a701fa51c7b54ca4f1cf95ea6af49d21485b3faf89",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
