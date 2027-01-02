export const name="reopen-window-fill";
export const id="dl_4ecf0ef09f5ba8eb8db8";
export const url=new URL("../icons/ui/windows-tabs/reopen-window/reopen-window-fill.svg?v=94141e5bdcf5f78e8c9fdcaf73b79fd6170c9e9a3a570b349b1b97ec052037b3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
