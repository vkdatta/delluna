export const name="horse-light";
export const id="dl_7c6b3a3598aa4e26bc02";
export const url=new URL("../icons/nature/animals-insects/horse/horse-light.svg?v=30c34f0247d7d2e185024eba498771493916cc62737de558f1e704e343f7b2f8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
