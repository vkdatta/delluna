export const name="sd-card";
export const id="dl_07ef8964ee80d079f3ac";
export const url=new URL("../icons/files-storage/databases-drives/sd-card/sd-card.svg?v=ed76c03d5fc37a19568a37f5f63b788c076da4c262132db8d794240f46d79a9b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
