export const name="eyedropper-thin";
export const id="dl_1f41524820104fd8a481";
export const url=new URL("../icons/drawing-design/drawing-tools/eyedropper/eyedropper-thin.svg?v=5540546c335465ad79d13ffb7cdbc8e894a0162806c746ebe4227d887d9f8335",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
