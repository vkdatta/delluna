export const name="hash-light";
export const id="dl_a1252a3e30624fdcb81c";
export const url=new URL("../icons/symbols/flags-signs/hash/hash-light.svg?v=b2a386bdad3f25d4ef541932d8a5b281124111791181e9cab565b2d66d2377f2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
