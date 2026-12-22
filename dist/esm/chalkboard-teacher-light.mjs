export const name="chalkboard-teacher-light";
export const id="dl_943afb1cccd14ba998a5";
export const url=new URL("../icons/education-work/school-learning/chalkboard-teacher/chalkboard-teacher-light.svg?v=f7a536f3dacdacc7bff7425d6d47c7950ac4a965358af9f8e712af3d359188c3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
