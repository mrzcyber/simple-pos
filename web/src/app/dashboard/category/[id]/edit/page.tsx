import EditForm from "@/components/category/edit"

export default async function EditProduct({params}:{params:Promise<{id:string}>}){
    const {id} = await params 

    return(
        <div className="p-12">
            <EditForm id={id}/>
        </div>
    )

}