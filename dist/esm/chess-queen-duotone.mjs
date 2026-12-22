export const name="chess-queen-duotone";
export const id="dl_4526e8758e5246908873";
export const url=new URL("../icons/icons/chess-queen/chess-queen-duotone.svg?v=1b442f70090f47cf08a8791680c4dcebaafe25843874004c97011989b89374b3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
