export const name="countertops";
export const id="dl_c20c02220f417adf3a25";
export const url=new URL("../icons/smart-home/appliances-kitchen/countertops/countertops.svg?v=c69cb2dcc1b87890f850c02befa7f071e29109b11f40039bec1f866d04b262bc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
