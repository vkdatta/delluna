export const name="arrow-big-up-fill";
export const id="dl_dec16d8a63144f1a8117";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-up/arrow-big-up-fill.svg?v=ab30bf89cece833c8980e69cca8c4d302e8662179a6a3aa12cbc9c9e98829b5c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
