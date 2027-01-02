export const name="sprint-fill";
export const id="dl_73b23e2ace104477e530";
export const url=new URL("../icons/health-medical/fitness-wellness/sprint/sprint-fill.svg?v=86e983ad626019ccf798efba240e94c68b702289d25d8b8e12f4e43e1d9f2ab8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
