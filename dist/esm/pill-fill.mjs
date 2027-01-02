export const name="pill-fill";
export const id="dl_9857fbbf3a3942979b10";
export const url=new URL("../icons/health-medical/medical-care/pill/pill-fill.svg?v=3dd728f32bfdaca3df59667e9575d3cdf3cec737521ace2814eba5077b40eb69",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
