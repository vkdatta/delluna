export const name="mop-fill";
export const id="dl_9ce82e4c89fa151e32f5";
export const url=new URL("../icons/smart-home/appliances-kitchen/mop/mop-fill.svg?v=af9dbf1fc9e83350348ff8c4edc50a035572b994160065b8b7e6c45c612e5994",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
