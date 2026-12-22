export const name="smart_display-fill";
export const id="dl_bec49485d83f4b89a627";
export const url=new URL("../icons/media/video-cinema/smart_display/smart_display-fill.svg?v=dd784326b342fba32a2443704419e9ee30186cc487f21fecd77cc652761ab382",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
