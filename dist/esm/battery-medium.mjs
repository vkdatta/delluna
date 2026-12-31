export const name="battery-medium";
export const id="dl_70e6429680ef4cacaa91";
export const url=new URL("../icons/mobile/battery/battery-medium/battery-medium.svg?v=e0a526292b1e4fe703358d43e470527d6aac9433bbe9f3485d1bdd1bcbaa327c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
