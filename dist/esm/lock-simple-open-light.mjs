export const name="lock-simple-open-light";
export const id="dl_5e1574b7eac44ead8503";
export const url=new URL("../icons/security/locks/lock-simple-open/lock-simple-open-light.svg?v=882c0aa395cccea01a9f709772a06b04be2665f3efbba9ba99238c1168ad2c76",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
