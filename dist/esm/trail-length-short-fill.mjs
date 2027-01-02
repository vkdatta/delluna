export const name="trail-length-short-fill";
export const id="dl_93f094f61a16498a4e2e";
export const url=new URL("../icons/health-medical/fitness-wellness/trail-length-short/trail-length-short-fill.svg?v=b89148a4ca8f0526ac10e35e72a8e15c07cf4ee77881bc5e12c5ef8331e02b99",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
