export const name="chevron-first-thin";
export const id="dl_761587afada8420b9131";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-first/chevron-first-thin.svg?v=42e5c97ae4a0cfd6cadcbd2660b06bebb08710a41f0ae6c313fc8ab7bb6d4a55",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
