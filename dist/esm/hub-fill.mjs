export const name="hub-fill";
export const id="dl_b42181b9f23c9e890390";
export const url=new URL("../icons/mobile/connectivity/hub/hub-fill.svg?v=75b229f0166fe75e991d65dcba246013f8b14c1e3b3db115fe67c5ef667bfbfe",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
