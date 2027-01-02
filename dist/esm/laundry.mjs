export const name="laundry";
export const id="dl_ddac598896a55c24c046";
export const url=new URL("../icons/smart-home/appliances-kitchen/laundry/laundry.svg?v=e8d10c59da9e6a04e4c3bb2ac3348d4025304c6a6c74331dc9ae08e8fb201c4f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
