export const name="bicycle-fill";
export const id="dl_059e0ac431cd447194f5";
export const url=new URL("../icons/transport/bikes-scooters/bicycle/bicycle-fill.svg?v=3e5b4e2d74a4a98111fe0d58c2163d86b57f4f957248bcb6433b317ca25ef2c1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
