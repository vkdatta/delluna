export const name="lips";
export const id="dl_a467af63c351f7855397";
export const url=new URL("../icons/health-medical/anatomy-specialties/lips/lips.svg?v=11d6f6b1620b9e784ce4c317a54bd27d4fef5199ee2f28af84b998556cdeee58",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
