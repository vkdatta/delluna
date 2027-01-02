export const name="distance";
export const id="dl_05c8742894c8448537f5";
export const url=new URL("../icons/health-medical/fitness-wellness/distance/distance.svg?v=adea648e368905ded0046dffab94132266c85ecdc0133259e9d79d7f3e1d4bbb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
