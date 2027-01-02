export const name="cinematic-blur-fill";
export const id="dl_51f05f257eaa0c2f7f11";
export const url=new URL("../icons/media/image-editing/cinematic-blur/cinematic-blur-fill.svg?v=713d52078fcb00834d7e10dd39233c267ec0d4c49b97ea6e29e615dd0ed814a1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
