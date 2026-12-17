export const name="globe-simple-thin";
export const id="dl_17e216efed624b639a22";
export const url=new URL("../icons/maps-places/globes-world/globe-simple/globe-simple-thin.svg?v=c4c54ee791c84ec08992af8cc033ed2aac64a7974c44ae8dd8a3e30adc2ab89d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
