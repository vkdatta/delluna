export const name="chalkboard-teacher-bold";
export const id="dl_feb45d05f7f54e6698f9";
export const url=new URL("../icons/education-work/school-learning/chalkboard-teacher/chalkboard-teacher-bold.svg?v=1640999236ead5b8a23cd9290b72eedada91e37baf7e9f008a09f6987acab048",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
