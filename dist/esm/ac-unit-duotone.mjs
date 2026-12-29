export const name="ac-unit-duotone";
export const id="dl_5e8c601f5a5f41d89f31";
export const url=new URL("../icons/icons-all/ac-unit/ac-unit-duotone.svg?v=6b0773985ce0bf57d085f5c7ee70ee1b8501f901b4f6e8ef947a59cff561a65b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
