export const name="check-fat-light";
export const id="dl_14cd6284660846bab717";
export const url=new URL("../icons/ui/selection-controls/check-fat/check-fat-light.svg?v=17b3274851200df8454c547fd9310dcf0979d7e46f50d7c27714c06ebaaa000d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
