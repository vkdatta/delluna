export const name="child-hat-fill";
export const id="dl_6eefe4ec39863553f71a";
export const url=new URL("../icons/people/body-demographics/child-hat/child-hat-fill.svg?v=974aa50211dd5dce38c7456aafc39ca4aaac549aa400d9dbea4e9ee736a2bc19",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
