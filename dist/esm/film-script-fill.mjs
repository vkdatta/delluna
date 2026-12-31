export const name="film-script-fill";
export const id="dl_7569b59a0ed3472c909b";
export const url=new URL("../icons/media/video-cinema/film-script/film-script-fill.svg?v=b1226cb27bf55fc59fe31f5e2bd262a70c669f5e5089bc7e103359d3f26fb5fe",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
