export const name="hiking-fill";
export const id="dl_426168c7820c2e2b5a63";
export const url=new URL("../icons/health-medical/fitness-wellness/hiking/hiking-fill.svg?v=845bb5b215a7d8affd12a60b61b39f8f11b348b4ff4ceb1cf5edacd4c9bfa753",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
