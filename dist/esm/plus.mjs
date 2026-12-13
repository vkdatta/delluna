export const name="plus";
export const id="dl_217bda60a5aa7e5f4edd";
export const url=new URL("../icons/math/operators/plus/plus.svg?v=89bdc12d9f29a54f3a6801b75ab4054b3cc15a15e9de84d7046197e2d40b068d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
