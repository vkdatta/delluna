export const name="web_stories-fill";
export const id="dl_c58dd6798f9f8d7e4ff6";
export const url=new URL("../icons/ui/windows-tabs/web_stories/web_stories-fill.svg?v=b475c7ad55f6ce7bb23292cd9e5743329ae143fdae5d6e7e9100cafb14235110",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
