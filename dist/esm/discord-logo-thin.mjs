export const name="discord-logo-thin";
export const id="dl_1c82b7208d6b48e4bea8";
export const url=new URL("../icons/brands/logos/discord-logo/discord-logo-thin.svg?v=550096c9f6671d7efc9f714f6bcd15ecec05678bd5820c650b220b27e9a972da",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
