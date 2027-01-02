export const name="google-tv-remote";
export const id="dl_35138e7b3c9432b77e82";
export const url=new URL("../icons/brands/logos/google-tv-remote/google-tv-remote.svg?v=9bc509e55409e185197e7f84432fe0f54f835d7b336931f5118c833fbda12a7e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
