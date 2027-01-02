export const name="orbit";
export const id="dl_bdbf95a93aaf2d098a3e";
export const url=new URL("../icons/nature/space-landscape-fire/orbit/orbit.svg?v=e3cb768a53d988fa55ba666ba9751368432b03abf6ea96ebba991793ef1c5e21",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
