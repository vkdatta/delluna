export const name="cooking-pot-thin";
export const id="dl_8325a6b01d344d1d836f";
export const url=new URL("../icons/smart-home/appliances-kitchen/cooking-pot/cooking-pot-thin.svg?v=5bcb618a5d6c106d05e41171be26659d9d8b646c6cef41bd3a8b1915a64bf40d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
