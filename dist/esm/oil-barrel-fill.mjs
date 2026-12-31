export const name="oil-barrel-fill";
export const id="dl_ab4e177dd0d8093c94e5";
export const url=new URL("../icons/tools-energy/hand-tools/oil-barrel/oil-barrel-fill.svg?v=fa3da38020efdff34fd65714303adcdfd90aa14ee541c2e724287d898b101810",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
