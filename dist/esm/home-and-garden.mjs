export const name="home-and-garden";
export const id="dl_5df11304fd5540600889";
export const url=new URL("../icons/maps-places/homes-houses/home-and-garden/home-and-garden.svg?v=f48033dc186a1d5b9a6239b1b761160603acf7805b0dbd3e3343c243fa31af4f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
