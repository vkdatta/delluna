export const name="earbuds";
export const id="dl_c893c533a37bf7e31240";
export const url=new URL("../icons/media/audio-devices-volume/earbuds/earbuds.svg?v=72ad6a151877b8dc4e58dace1ea4ccec7c7348009ef4d0abbec78343ebab8247",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
