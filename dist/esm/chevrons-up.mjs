export const name="chevrons-up";
export const id="dl_a72cf5ac64d044ed9865";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-up/chevrons-up.svg?v=dc47a3f9f75cc2fdcd614776057786cfeb9e15810053295393c95ee4e21f9846",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
