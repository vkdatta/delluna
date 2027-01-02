export const name="multicooker";
export const id="dl_f683ed475b08df684dbf";
export const url=new URL("../icons/smart-home/appliances-kitchen/multicooker/multicooker.svg?v=0f3dd27078177976525355c196f91f298d8d0726c3ed2cd928f41a1349294cce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
