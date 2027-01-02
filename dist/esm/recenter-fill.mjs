export const name="recenter-fill";
export const id="dl_6e2a9f3f31fd058eb0dd";
export const url=new URL("../icons/maps-places/locations-pins/recenter/recenter-fill.svg?v=e63ff1fabcb7e5022a605aa681e67b186f32c274c65dcfbfab9e12340d3b915a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
