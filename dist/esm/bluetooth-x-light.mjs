export const name="bluetooth-x-light";
export const id="dl_0ba5520139804699bc37";
export const url=new URL("../icons/mobile/connectivity/bluetooth-x/bluetooth-x-light.svg?v=a71ad22925171afa22f963953f6a0776ef0ad296ca12a081e19ee6608cc9235b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
