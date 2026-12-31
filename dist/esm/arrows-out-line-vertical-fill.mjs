export const name="arrows-out-line-vertical-fill";
export const id="dl_a70542fabd694d8cbac8";
export const url=new URL("../icons/arrows/swap-sync/arrows-out-line-vertical/arrows-out-line-vertical-fill.svg?v=26eec7c626c1b493e3bfe728bbc33e055b5e61d5c7b6f39b9da2f97340ee637a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
