export const name="allergy-bold";
export const id="dl_5337dea03f04425893ed";
export const url=new URL("../icons/health-medical/medical-care/allergy/allergy-bold.svg?v=2f7de9ff90543889b90b399038cda648357148b305d147c416bbb76c607cde26",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
