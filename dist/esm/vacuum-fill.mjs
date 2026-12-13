export const name="vacuum-fill";
export const id="dl_aa048623a4d2db818fd1";
export const url=new URL("../icons/smart-home/appliances-kitchen/vacuum/vacuum-fill.svg?v=ccde7c7f84b8f5b5871f89603fb7b87d15921a8ffca90370dc88f178893a3f19",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
