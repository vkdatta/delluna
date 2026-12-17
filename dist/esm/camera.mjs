export const name="camera";
export const id="dl_a345e5a9328d4a9ba124";
export const url=new URL("../icons/media/photography-camera/camera/camera.svg?v=828586c1aba6b14bd0c37516c98fee59b65829f513d36d18a85a285851e07006",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
