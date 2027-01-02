export const name="tv-with-assistant";
export const id="dl_da256203a2028c533a40";
export const url=new URL("../icons/media/video-cinema/tv-with-assistant/tv-with-assistant.svg?v=1e227c5aa440689381e3509f1d8ef189babb527ea95c8621097888d48fd8d837",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
