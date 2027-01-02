export const name="science-fill";
export const id="dl_9f288c48450f153de62d";
export const url=new URL("../icons/health-medical/science-lab/science/science-fill.svg?v=1e969f9b9ad0f6b8c22ed7f8d2535129c2a2c22cbdcdd11e613db337f2d159a2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
