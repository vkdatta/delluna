export const name="browse-activity-fill";
export const id="dl_70303fc2b3f450b1a5dd";
export const url=new URL("../icons/ui/windows-tabs/browse-activity/browse-activity-fill.svg?v=72926408a21d117b6258140ce4d000a944ef1d021eaadc5fae4b96df64789e11",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
