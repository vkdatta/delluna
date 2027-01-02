export const name="imagesearch-roller";
export const id="dl_c1f1ee462a9c16136d7f";
export const url=new URL("../icons/media/photography-camera/imagesearch-roller/imagesearch-roller.svg?v=2c06f5b17ef926128eb16df8d5a5b53f476b272b6e08f1ddb635a7162a96f7e0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
