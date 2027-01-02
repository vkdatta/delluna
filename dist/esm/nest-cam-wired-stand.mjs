export const name="nest-cam-wired-stand";
export const id="dl_0642efcf024448942665";
export const url=new URL("../icons/smart-home/nest-devices/nest-cam-wired-stand/nest-cam-wired-stand.svg?v=979db6332a5edcbe9ea4f65761f56d8cc6d7b880bc026c5820ee5fe0dbc5ba01",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
