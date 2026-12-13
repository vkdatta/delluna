export const name="list-numbers-thin";
export const id="dl_1fe844121fb54f22b1b7";
export const url=new URL("../icons/text-editing/lists/list-numbers/list-numbers-thin.svg?v=5124c0ec9f4f9a8e380e8e5a1e3d3ed6092d5d361211498e58b7942b1fb02f7e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
