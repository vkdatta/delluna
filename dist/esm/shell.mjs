export const name="shell";
export const id="dl_920e679e143945cb8aee";
export const url=new URL("../icons/nature/animals-insects/shell/shell.svg?v=0ba2a83b53a4060d4f8845c5e57015a561dc45cdc6240eccc8f4b521c7ee9554",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
