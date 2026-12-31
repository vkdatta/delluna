export const name="subtitles-slash-fill";
export const id="dl_9e57af083047f1d91a71";
export const url=new URL("../icons/media/video-cinema/subtitles-slash/subtitles-slash-fill.svg?v=e7285af24090f2016400bf083a3ec9e665c69571d1a46dc05b1deef07ad1d253",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
