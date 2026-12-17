export const name="square-kanban";
export const id="dl_07eccdab53b74a86b7a1";
export const url=new URL("../icons/shapes/basic-shapes/square-kanban/square-kanban.svg?v=27023ed1c4e54cf0fa5fce77f3408082084d31a6475db6905a92eaad28040d28",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
