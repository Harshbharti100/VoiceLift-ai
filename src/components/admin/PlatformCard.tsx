interface Props {

title:string;

value:number|string;

}

export default function PlatformCard({

title,

value,

}:Props){

return(

<div className="bg-white rounded-3xl border border-slate-200 p-6">

<p className="text-slate-500">

{title}

</p>

<h2 className="text-5xl font-bold mt-3">

{value}

</h2>

</div>

);

}