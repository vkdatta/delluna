export const name="demography-fill";
export const id="dl_840beae5fcba95975d22";
export const url=new URL("../icons/health-medical/medical-care/demography/demography-fill.svg?v=784a36f36f45141b55da90793d428f0fcb65070025282516cf2c49026809e552",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
