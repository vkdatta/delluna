export const name="wifi-settings-thin";
export const id="dl_1d34d55a2d91490197bc";
export const url=new URL("../icons/wifi-icons/wifi-settings/wifi-settings-thin.svg?v=43d6071bccecf7afdefe44dd2fe2e8e77f2c9de959c354cd0824f031b7897a09",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
