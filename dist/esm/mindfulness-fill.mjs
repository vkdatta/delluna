export const name="mindfulness-fill";
export const id="dl_ab0792a1f24ec1d89f51";
export const url=new URL("../icons/health-medical/fitness-wellness/mindfulness/mindfulness-fill.svg?v=57de61e3da5f29d14d6bd410ff6d5b49313a31a15d91ea749571a1546d545044",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
