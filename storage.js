const KEY='hassan_x_toolkit_maker_v1';
export function saveDraft(data){localStorage.setItem(KEY,JSON.stringify(data));}
export function loadDraft(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch{return null}}
export function getSaved(){try{return JSON.parse(localStorage.getItem(KEY+'_library')||'[]')}catch{return []}}
export function saveToLibrary(data){const list=getSaved();const item={...data,_savedAt:new Date().toISOString(),_id:data._id||('t_'+Date.now())};const i=list.findIndex(x=>x._id===item._id);if(i>=0)list[i]=item;else list.unshift(item);localStorage.setItem(KEY+'_library',JSON.stringify(list.slice(0,40)));return item}
export function removeSaved(id){localStorage.setItem(KEY+'_library',JSON.stringify(getSaved().filter(x=>x._id!==id)))}