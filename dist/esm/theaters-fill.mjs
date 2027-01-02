export const name="theaters-fill";
export const id="dl_df04da6059d9d91766b1";
export const url=new URL("../icons/media/video-cinema/theaters/theaters-fill.svg?v=d2f09877102473b9cd711fc9a795676db842f3fd7792fe02eefdc02cfcfc8603",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
