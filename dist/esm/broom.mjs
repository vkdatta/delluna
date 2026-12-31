export const name="broom";
export const id="dl_58f7625204fb40659eee";
export const url=new URL("../icons/smart-home/appliances-kitchen/broom/broom.svg?v=84655c925dc85d6ccff43937b489979d670db79400dc762ebec3bbf30ac1131e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
