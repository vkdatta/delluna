export const name="labs-fill";
export const id="dl_718ce7303bd329889405";
export const url=new URL("../icons/health-medical/science-lab/labs/labs-fill.svg?v=cb9e6ea6cdf5bccb633e027ac2c13b4744c831316026a1efa5897e2c4ea77239",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
