export const name="horse";
export const id="dl_af6df556eacf48d8b55d";
export const url=new URL("../icons/nature/animals-insects/horse/horse.svg?v=396c7c701474b4b77c36490dc7676d4ef6d8a8626688c728b7c795fb7aeb2c70",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
