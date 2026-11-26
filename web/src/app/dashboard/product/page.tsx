import { ProductTable } from "@/components/product/table"
import {Button} from "@/components/ui/button"
import { FieldDescription, FieldGroup, FieldLegend, FieldSet } from "@/components/ui/field"
import Link from "next/link"


export default function Product (){
    return(
        <div className="w-full min-h-screen flex flex-col p-12 gap-12">
            <FieldSet className="w-full flex flex-row justify-between"> 
                <FieldGroup className="gap-0">
                <FieldLegend className="text-lg">Manage Product</FieldLegend>
                <FieldDescription className="text-lg">
                    Manage your product in here
                </FieldDescription>
                </FieldGroup>
                <Button nativeButton={false} className={"text-lg"} size={"xl"} variant={"default"} render={<Link href={'product/new'}/>}> Create </Button>
            </FieldSet>            
            <ProductTable/>
        </div>
    )
}