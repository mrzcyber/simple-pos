"use client"
import { Edit3Icon,Trash } from "lucide-react"
import {  FieldSet } from "@/components/ui/field"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table"
import Image from "next/image"
import { Button } from "../ui/button"
import Link from "next/link"
import { Product } from "@/lib/types"
import { useQuery } from "@tanstack/react-query"



export function ProductTable(){

    const { data: product = [] } = useQuery<Product[]>({
      queryKey: ["product"],
      queryFn: async () => {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/product`,{
            method:"GET",
            credentials: "include"
        })
        if (!res.ok) throw new Error("failed to load product")
        const result = await res.json()
        return result.data
      },
    })
    
    
    return(
        <div>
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
                        <TableCell>{<Image src={`${process.env.NEXT_PUBLIC_API_URL}/${p.image}`} alt="image" width={60} height={60}/>}</TableCell>
                        <TableCell>{p.name}</TableCell>
                        <TableCell>{p.price}</TableCell>
                        <TableCell>{p.brand.name}</TableCell>
                        <TableCell>{p.category.name}</TableCell>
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