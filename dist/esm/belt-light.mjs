export const name="belt-light";
export const id="dl_8a32ea3392d24887b7bc";
export const url=new URL("../icons/leisure/fashion/belt/belt-light.svg?v=b8f370e1d92ab0ae0f231ed7f4bc8c1e02a768936aa62e50c76300b741b0b933",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
