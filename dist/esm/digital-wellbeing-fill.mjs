export const name="digital-wellbeing-fill";
export const id="dl_d19ff9dbdcd4f265862e";
export const url=new URL("../icons/health-medical/fitness-wellness/digital-wellbeing/digital-wellbeing-fill.svg?v=cba435eb2c239d7d5b5fe2bd203ec5f189484aab1ad7dea88c3c66dc1973b29c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
