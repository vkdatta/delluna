export const name="commit";
export const id="dl_1b381232bcddf2554abf";
export const url=new URL("../icons/development/version-control/commit/commit.svg?v=4e91bc576895a06e4a4edfe68aea83ecb44f68bdc96f5b4044f3ed2ac030be9f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
