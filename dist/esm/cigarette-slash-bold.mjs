export const name="cigarette-slash-bold";
export const id="dl_c31a4f0e23b14b9c8eb9";
export const url=new URL("../icons/health-medical/medical-care/cigarette-slash/cigarette-slash-bold.svg?v=09c2b5e996611646e5a961ab01fb3282a5078d9f96366af981fb4ba2181d12f1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
