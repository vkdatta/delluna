export const name="countertops-fill";
export const id="dl_e39d90f00f530eaa3fc0";
export const url=new URL("../icons/smart-home/appliances-kitchen/countertops/countertops-fill.svg?v=cd297df8e43fe31aef1ce98ac8ad97a0fa7361ed8508b6a0163fb69a02497e82",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
