export const name="cut-thin";
export const id="dl_9243347b01d342619c7e";
export const url=new URL("../icons/cut-copy-paste-delluna-weights/cut/cut-thin.svg?v=3f95fc2b1eb391de87342a674eabb36d0b45bc559502a152f3acb892826b2bff",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
