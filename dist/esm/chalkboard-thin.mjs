export const name="chalkboard-thin";
export const id="dl_9e1500d3f1964afdbb06";
export const url=new URL("../icons/education-work/school-learning/chalkboard/chalkboard-thin.svg?v=9c51813d347d272a3ce38252281021c18db09a86a6b44035069de9245c7e041c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
