export const name="cut-light";
export const id="dl_98a61fa5dc1b456f94e4";
export const url=new URL("../icons/cut-copy-paste-delluna-weights/cut/cut-light.svg?v=ce80c9a4d0f198f1120944236df8baa8be30952e4e548510900ee03489e3af28",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
