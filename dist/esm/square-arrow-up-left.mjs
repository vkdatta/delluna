export const name="square-arrow-up-left";
export const id="dl_539a6b611cd942288e7b";
export const url=new URL("../icons/arrows/in-circle-square/square-arrow-up-left/square-arrow-up-left.svg?v=704d32242ef8de589d1f568f66fa654c526faddd5eccdf059294a9e6d619ca61",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
