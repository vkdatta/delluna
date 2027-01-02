export const name="home-speaker-fill";
export const id="dl_39df73c717564460df27";
export const url=new URL("../icons/smart-home/nest-devices/home-speaker/home-speaker-fill.svg?v=50105d481e81d9bec532b12b986ab0610a19fe110b61854c4ecde76caf234f29",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
