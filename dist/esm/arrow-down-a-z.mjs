export const name="arrow-down-a-z";
export const id="dl_539d9cd79e1740d3bde5";
export const url=new URL("../icons/arrows/straight/arrow-down-a-z/arrow-down-a-z.svg?v=2ed56ec9b6da9bb0d330bde291a6149bf9fbec39a4b288b622dc4ad5715c2c4e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
