export const name="tools-level";
export const id="dl_74d20fd5ea8ec0391ccd";
export const url=new URL("../icons/tools-energy/hand-tools/tools-level/tools-level.svg?v=eb53eccce50f5931c70738c38b5ceb0a1421aa3eb65b18ac1d5f3827457fa42a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
