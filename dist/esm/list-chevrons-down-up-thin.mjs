export const name="list-chevrons-down-up-thin";
export const id="dl_68e80e9c75084ef2a379";
export const url=new URL("../icons/delluna-chevrons-6-weights/list-chevrons-down-up/list-chevrons-down-up-thin.svg?v=11843563dff6e08e258ef6b7d986c61530692e48b6f027ba1b5225698be46b1f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
