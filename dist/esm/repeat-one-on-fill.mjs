export const name="repeat-one-on-fill";
export const id="dl_50da45bc482d07521f94";
export const url=new URL("../icons/media/playback-controls/repeat-one-on/repeat-one-on-fill.svg?v=3bd8b71afcd5498c1d028c66ba903bcd8a44f93b5044e5a3313327575c81b230",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
