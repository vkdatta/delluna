export const name="host";
export const id="dl_d6b429c6b34092de0774";
export const url=new URL("../icons/development/code/host/host.svg?v=cafea1fd9f34adb91826f4d1e313361279a55c47f40de505176302622ab43125",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
