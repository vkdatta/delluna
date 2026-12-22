export const name="step_over-fill";
export const id="dl_c67a393966ca682fce1e";
export const url=new URL("../icons/arrows/move-resize/step_over/step_over-fill.svg?v=eed975c353a620683158a20416c33edb2c23d8743a5779d4b2c449ff3680aa36",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
