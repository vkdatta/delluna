export const name="do-not-touch";
export const id="dl_b4c7b7ab88cd9106d996";
export const url=new URL("../icons/ui/status-alerts/do-not-touch/do-not-touch.svg?v=eb0ac415741c0db887b9bf3fd436ebcc49d5ef2c4ed632b21bf363330303f5b3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
