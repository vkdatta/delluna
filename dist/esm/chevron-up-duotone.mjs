export const name="chevron-up-duotone";
export const id="dl_eccd552f02aa468ab0c6";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-up/chevron-up-duotone.svg?v=b6122cce4bb5942b107e0cca2f9f6670b0066200be79516d9d839b173e7d79a1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
