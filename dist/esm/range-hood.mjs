export const name="range-hood";
export const id="dl_119b86cde1c90d6a58ba";
export const url=new URL("../icons/smart-home/appliances-kitchen/range-hood/range-hood.svg?v=da62ee5afefa6c875f056b66e4d43e339c9cd0599ecb8eb13f1d4e7f23c09efc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
