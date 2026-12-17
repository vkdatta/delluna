export const name="cigarette-slash";
export const id="dl_b37630c9d42f4fe69dc0";
export const url=new URL("../icons/health-medical/medical-care/cigarette-slash/cigarette-slash.svg?v=ae36a2008d3453662df8c0556382d67d07f4e814020abf7684a245056fcb6ec4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
