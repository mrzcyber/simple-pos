import {Button} from "@/components/ui/button"
import { FieldDescription, FieldGroup, FieldLegend, FieldSet } from "@/components/ui/field"
import Link from "next/link"
import { Edit3Icon,Trash } from "lucide-react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import Image from "next/image"
const product = [
  {
    id: 1,
    name: "iPhone 17",
    price: 15000000,
    image: "image-1730000000000-123456789.png",
    brand: "Apple",
    category: "Smartphone"
  },


]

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

            <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[100px]">Id</TableHead>
                      <TableHead>Image</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Brand</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {product.map((p) => (
                      <TableRow key={p.id}>
                        <TableCell>{p.id}</TableCell>
                        <TableCell>{<Image src={`${process.env.NEXT_PUBLIC_API_URL}/public/${p.image}`} alt="image" width={20} height={20}/>}</TableCell>
                        <TableCell>{p.name}</TableCell>
                        <TableCell>{p.price}</TableCell>
                        <TableCell>{p.brand}</TableCell>
                        <TableCell>{p.category}</TableCell>
                        <TableCell>
                            {
                                <FieldSet className=" flex flex-row gap-3"> 
                                <Button nativeButton={false} size={"sm"} variant={"destructive"} render={<Link href={'product/new'}/>}> <Edit3Icon/> </Button>
                                <Button nativeButton={false} size={"sm"} variant={"secondary"} render={<Link href={'product/new'}/>}> <Trash/> </Button>
                                </FieldSet>
                            }
                        </TableCell>

                      </TableRow>
                    ))}
                  </TableBody>
            </Table>
                

        </div>
    )
}