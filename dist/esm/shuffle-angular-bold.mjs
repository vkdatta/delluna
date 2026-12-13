export const name="shuffle-angular-bold";
export const id="dl_c7eda6603395116e380c";
export const url=new URL("../icons/media/playback-controls/shuffle-angular/shuffle-angular-bold.svg?v=616699389270f99ba7905c0c52d489747ccc27cdb5c628b3e51dacd1115dde3c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
