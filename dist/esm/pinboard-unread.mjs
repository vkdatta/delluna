export const name="pinboard-unread";
export const id="dl_6a7beb8c368d00d4fe29";
export const url=new URL("../icons/ui/layout-panels/pinboard-unread/pinboard-unread.svg?v=1c9b1d9ed12a8d058a7c718937a78f7a0d1eacedd405dd2297b3b76227cf7f6b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
