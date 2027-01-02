export const name="podcasts-fill";
export const id="dl_bf1fd6eaeaa1d9cdd476";
export const url=new URL("../icons/media/music-audio/podcasts/podcasts-fill.svg?v=a154caae52e8448e625897b867c7fc92d97faa666d54c7e5c4645a58def53cda",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
