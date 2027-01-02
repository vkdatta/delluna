export const name="mimo-disconnect";
export const id="dl_dabaecdffeeadded68cc";
export const url=new URL("../icons/development/code/mimo-disconnect/mimo-disconnect.svg?v=b97637eec9f1c3a53f2350ce99a43c51c978479138bd5ca4e32add29de0e4f21",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
