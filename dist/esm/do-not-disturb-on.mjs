export const name="do-not-disturb-on";
export const id="dl_607413c20aacd4efd360";
export const url=new URL("../icons/ui/status-alerts/do-not-disturb-on/do-not-disturb-on.svg?v=01f6be2dd5c984de7ad015342770379f122cadb4f771959f6e4e31b8c92e4ee5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
