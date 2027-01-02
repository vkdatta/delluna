export const name="view-compact-fill";
export const id="dl_12e78fc0a165dd85de37";
export const url=new URL("../icons/ui/layout-panels/view-compact/view-compact-fill.svg?v=e4432d315ca261b55b2d5d74f0deafc6684793c8c4f03285078fd1f6f8a7bf19",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
