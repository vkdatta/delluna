export const name="nat-fill";
export const id="dl_77ba2a99f7f9cfbacb1c";
export const url=new URL("../icons/development/code/nat/nat-fill.svg?v=d5b1bb9eb1526f34921383b4bb60769e0576d56e2b56b983b9d872f0f993efb1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
