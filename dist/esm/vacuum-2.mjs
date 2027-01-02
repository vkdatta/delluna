export const name="vacuum-2";
export const id="dl_55b3adb1bd6dd54ce7ff";
export const url=new URL("../icons/smart-home/appliances-kitchen/vacuum-2/vacuum-2.svg?v=217912ebcb15f60503183fc06d48bc08fa2acf637fe92ce3069d41a9d3ef842b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
