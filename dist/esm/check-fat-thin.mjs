export const name="check-fat-thin";
export const id="dl_46d113b0f957411b8e10";
export const url=new URL("../icons/ui/selection-controls/check-fat/check-fat-thin.svg?v=29fec3b27094d22ea9455b1644dcb3725c8e3ec39479aded813779b46292c67b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
