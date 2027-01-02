export const name="neurology-fill";
export const id="dl_a96fb45cc098e1e6548c";
export const url=new URL("../icons/health-medical/medical-care/neurology/neurology-fill.svg?v=b17d5a99939fc32102e428586626222b345dcc3d46096636c5a0d1a9e27817f8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
