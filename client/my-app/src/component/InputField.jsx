import { useController } from "react-hook-form";


const InputField =({control,name,label,type="text"}) =>{
 
    const {field,fieldState} = useController({name,control});

    return (

        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
             
              <input
                {...field}
                type={type}
                className={`w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
          fieldState.error ? "border-red-500" : "border-gray-300"
        }`}
             />

             {fieldState.error && (
                <p className="text-red-500 text-sm">{fieldState.error.message}</p>
             )}

        </div>
    )

}

export default InputField