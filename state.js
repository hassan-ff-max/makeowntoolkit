export const state={data:{name:'',categories:[],logo:'',projects:[],style:'3D Aurora',theme:'3d',settings:{tilt:true,intro:true,buttons:true,background:true}},activeId:null};
export function uid(){return 'p_'+Math.random().toString(36).slice(2,10)}
export function clone(value){return JSON.parse(JSON.stringify(value))}