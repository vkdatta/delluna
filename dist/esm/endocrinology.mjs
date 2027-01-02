export const name="endocrinology";
export const id="dl_a0481ea1b028e41d725e";
export const url=new URL("../icons/health-medical/anatomy-specialties/endocrinology/endocrinology.svg?v=df1422f94cdfb7e4952908af8fccada72f45ff102cf3d3bdd1ed50cbebd49446",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
