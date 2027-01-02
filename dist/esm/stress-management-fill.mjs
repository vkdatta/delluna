export const name="stress-management-fill";
export const id="dl_53d9ead2aed079da6531";
export const url=new URL("../icons/health-medical/fitness-wellness/stress-management/stress-management-fill.svg?v=f95fcfaf84e6de423779a23fcbc6ca9a94b3dde41c6324eaa1f800f768de562e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
