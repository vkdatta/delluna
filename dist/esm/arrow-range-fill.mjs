export const name="arrow-range-fill";
export const id="dl_2edef4dd0ab0d9ec6fce";
export const url=new URL("../icons/arrows/straight/arrow-range/arrow-range-fill.svg?v=9f129f693d9189a0e3732eb41f52bbeb66fa9d8c8ce4fda947247fd427c25b18",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
