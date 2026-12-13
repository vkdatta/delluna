export const name="focus";
export const id="dl_37217cdd281c4b4a9e32";
export const url=new URL("../icons/media/photography-camera/focus/focus.svg?v=8d08d573955bae7eabd785adc7e26c6dbb474387084576c95d9c2d7a25e8f612",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
