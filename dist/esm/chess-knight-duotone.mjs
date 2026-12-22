export const name="chess-knight-duotone";
export const id="dl_0f7b805fb1a845aa9161";
export const url=new URL("../icons/icons/chess-knight/chess-knight-duotone.svg?v=cea4f58c82aafa59cb576e2baa064b68be79c70bd142b4fe0ee28fa871aa860e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
