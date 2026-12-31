export const name="chevrons-up-thin";
export const id="dl_71b6e3389bdd4c04a057";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-up/chevrons-up-thin.svg?v=1c9f7837234870d5bdc43b50d064e1cb2089fae99d5d5575011817c6bd45b4da",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
