export const name="nest-eco-leaf";
export const id="dl_e33c09103c5fd10a492b";
export const url=new URL("../icons/smart-home/nest-devices/nest-eco-leaf/nest-eco-leaf.svg?v=bab4c216dddc45f2429c36a29e0ba2c648cb38409f88b26b2fbd8539d89b5df6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
