export const name="deskphone";
export const id="dl_92c9d5da62cc3aaf141f";
export const url=new URL("../icons/communication/calls-contacts/deskphone/deskphone.svg?v=b677fad4d64e3d22347b0b16b83ac021771fae51bfba46bbebdf3d2dae2b1ca1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
