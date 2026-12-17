export const name="wifi-remove-light";
export const id="dl_9253061b9b5c48a882ce";
export const url=new URL("../icons/wifi-icons/wifi-remove/wifi-remove-light.svg?v=e28cd5eee6da84786ce8401e756a72ad613633ab006a3eef5ee624fb62cf6506",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
