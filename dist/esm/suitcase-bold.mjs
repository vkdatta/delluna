export const name="suitcase-bold";
export const id="dl_1181906f644558524e6c";
export const url=new URL("../icons/education-work/business-office/suitcase/suitcase-bold.svg?v=faa55b4f3414afb30135cba790b316e66f5f070920d351a4590681fefd63faac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
