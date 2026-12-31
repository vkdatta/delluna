export const name="code-block-thin";
export const id="dl_584515a04d8146fab4a2";
export const url=new URL("../icons/development/code/code-block/code-block-thin.svg?v=b9fc6bd97fc7f454c980747b295be935d77960ffba2a6c73a437033024f71e4d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
