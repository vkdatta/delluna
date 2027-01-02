export const name="home-max-dots";
export const id="dl_1bcd67af58c2e7d348dd";
export const url=new URL("../icons/smart-home/nest-devices/home-max-dots/home-max-dots.svg?v=b49c68197ee3b69369bb6cd1c8b33c54c5855b0c66bfda08f7c71f18f4f3add9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
