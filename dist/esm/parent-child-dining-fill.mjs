export const name="parent-child-dining-fill";
export const id="dl_f2211a96ad43cc26b4a2";
export const url=new URL("../icons/people/body-demographics/parent-child-dining/parent-child-dining-fill.svg?v=c4f51aa3a6f306fee7f9fd0df34ccbc8701162ea45fa04e8a566d6de6dc9f181",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
