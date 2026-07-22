interface Props {

  title:string;

  value:string|number;

}

export default function KPI({

title,

value,

}:Props){

return(

<div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">

<p className="text-slate-500">

{title}

</p>

<h2 className="text-4xl font-bold mt-3">

{value}

</h2>

</div>

);

}