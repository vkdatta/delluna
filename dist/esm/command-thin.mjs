export const name="command-thin";
export const id="dl_c01613a2fe9a497db6c8";
export const url=new URL("../icons/development/code/command/command-thin.svg?v=11cf7b2e0b03a9d24972af0ae21a3f599da85c3a12c727fb4f6b53197f315290",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
