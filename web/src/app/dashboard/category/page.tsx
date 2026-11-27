import { CategoryTable } from "@/components/category/table"
import {Button} from "@/components/ui/button"
import { FieldDescription, FieldGroup, FieldLegend, FieldSet } from "@/components/ui/field"
import Link from "next/link"


export default function Brand (){
    return(
        <div className="w-full max-w-2xl min-h-screen flex flex-col p-12 gap-12">
            <FieldSet className="w-full flex flex-row justify-between"> 
                <FieldGroup className="gap-0">
                <FieldLegend className="text-lg">Manage Category</FieldLegend>
                <FieldDescription className="text-lg">
                    Manage your category in here
                </FieldDescription>
                </FieldGroup>
                <Button nativeButton={false} className={"text-lg"} size={"xl"} variant={"default"} render={<Link href={'category/new'}/>}> Create </Button>
            </FieldSet>            
            <CategoryTable/>
        </div>
    )
}