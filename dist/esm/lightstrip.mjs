export const name="lightstrip";
export const id="dl_07695c6b0d979bf05e32";
export const url=new URL("../icons/smart-home/lighting/lightstrip/lightstrip.svg?v=51a0d9309c5a5d186bd7a0cdcbb69e9c3bb3ce1fc8930e27d5c856ef5dd0315f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
