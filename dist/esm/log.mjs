export const name="log";
export const id="dl_0a2f5bcf33504a06bf47";
export const url=new URL("../icons/development/code/log/log.svg?v=882d47bb816b4f24d69203b2c67a63866ef0b6aa5efd098ca6603c2c6165f8c3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
