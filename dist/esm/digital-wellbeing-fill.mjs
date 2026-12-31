export const name="digital-wellbeing-fill";
export const id="dl_d19ff9dbdcd4f265862e";
export const url=new URL("../icons/health-medical/fitness-wellness/digital-wellbeing/digital-wellbeing-fill.svg?v=b69dfa405c5fc7f3d981892685bd360a0a9cb1de85ec17558cf53ea800860711",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
