export const name="width-wide";
export const id="dl_ba2ed594b27fd7a0be5e";
export const url=new URL("../icons/ui/layout-panels/width-wide/width-wide.svg?v=62f0533f26a998c7539f060cba82acd99b00a75d382e8c8342ec16e215d5197f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
