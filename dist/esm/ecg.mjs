export const name="ecg";
export const id="dl_0f68391ea12264b8fee1";
export const url=new URL("../icons/health-medical/medical-care/ecg/ecg.svg?v=82166c0b02f29d45400f1712601ee108182e46b43f00a830d83526208c17fc05",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
