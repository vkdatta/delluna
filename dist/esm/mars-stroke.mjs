export const name="mars-stroke";
export const id="dl_99b60625fdb4493ea976";
export const url=new URL("../icons/people/body-demographics/mars-stroke/mars-stroke.svg?v=1c1f4c273aa6b72970bf4915ef3086d48e096a5013f9b3a4df347aede1c734c6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
