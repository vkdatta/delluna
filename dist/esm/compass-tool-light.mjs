export const name="compass-tool-light";
export const id="dl_1fae5c2d59c347b69515";
export const url=new URL("../icons/maps-places/navigation-compass/compass-tool/compass-tool-light.svg?v=905c5edbd4b1edad8a7a61c4a636d75d51807ca22772abebe90145d8b37e837e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
