export const name="columns-bold";
export const id="dl_3bed56803bfa435a8cc9";
export const url=new URL("../icons/text-editing/tables/columns/columns-bold.svg?v=d59f15294062296bb5c6572894ed00780407e122cf53fcbdf33677e8f572b910",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
