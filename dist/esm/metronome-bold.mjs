export const name="metronome-bold";
export const id="dl_a11cf986c8e14d2bbca7";
export const url=new URL("../icons/media/music-audio/metronome/metronome-bold.svg?v=defe401494675abedbad0671f33b19bf8f79cc74c9551c9edbcffaab9d7decfa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
