export const name="arrows-vertical-fill";
export const id="dl_e1e1a1343035406bb628";
export const url=new URL("../icons/arrows/swap-sync/arrows-vertical/arrows-vertical-fill.svg?v=85f029004761d94e3d35201c00e1ce2e0afc7a635093207361ebc09c10ffd5f1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
