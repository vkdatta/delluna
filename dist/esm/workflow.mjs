export const name="workflow";
export const id="dl_5f8a5bf2cabc4368a1df";
export const url=new URL("../icons/development/code/workflow/workflow.svg?v=402f6c4cccb91c9dea372313881b82ecff7f44e756907b3eff8404d1afd755e8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
