export const name="home-and-garden";
export const id="dl_5df11304fd5540600889";
export const url=new URL("../icons/maps-places/homes-houses/home-and-garden/home-and-garden.svg?v=63982ce260fa8c99e1228a9ca7d7a4dcfdf9f642b9b1d4b4d92efcaac659c4d6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
